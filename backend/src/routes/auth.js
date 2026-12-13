const { OAuth2Client } = require("google-auth-library");
const pool = require("../db");
const { createSession, destroySession, requireUser } = require("../session");
const { hashPassword, checkPassword } = require("../password");

const email = { type: "string", maxLength: 254, pattern: "^\\s*[^\\s@]+@[^\\s@]+\\.[^\\s@]+\\s*$" };
const password = { type: "string", minLength: 8, maxLength: 128 };

const body = (properties) => ({
    body: { type: "object", required: Object.keys(properties), additionalProperties: false, properties }
});

// Slows down password guessing (ignored when rate limiting is switched off)
const strict = { rateLimit: { max: 20, timeWindow: "1 minute" } };

const publicUser = (user) => ({ id: String(user.id), name: user.name, email: user.email });

async function authRoutes(fastify) {
    const clientId = process.env.GOOGLE_CLIENT_ID || "";
    const google = new OAuth2Client(clientId);
    // Compared against when an email is unknown, so both cases take the same time
    const dummyHash = await hashPassword("no-such-user");

    fastify.get("/api/auth/config", async () => ({ success: true, googleClientId: clientId }));

    fastify.get("/api/auth/me", { preHandler: requireUser }, async (request, reply) => {
        reply.header("Cache-Control", "no-store");
        return { success: true, user: publicUser(request.user) };
    });

    fastify.post("/api/auth/signup", {
        config: strict,
        schema: body({ name: { type: "string", minLength: 1, maxLength: 60 }, email, password })
    }, async (request, reply) => {
        const name = request.body.name.trim();
        if (!name) return reply.code(400).send({ success: false, message: "Please enter your name" });

        const result = await pool.query(
            `INSERT INTO users (email, name, password_hash) VALUES ($1, $2, $3)
             ON CONFLICT (email) DO NOTHING RETURNING id, name, email`,
            [request.body.email.trim().toLowerCase(), name, await hashPassword(request.body.password)]
        );
        const user = result.rows[0];
        if (!user) {
            return reply.code(409).send({ success: false, message: "That email already has an account. Log in instead." });
        }

        await createSession(reply, user.id);
        return reply.code(201).send({ success: true, user: publicUser(user) });
    });

    fastify.post("/api/auth/login", {
        config: strict,
        schema: body({ email, password })
    }, async (request, reply) => {
        const result = await pool.query(
            "SELECT id, name, email, password_hash FROM users WHERE email = $1",
            [request.body.email.trim().toLowerCase()]
        );
        const user = result.rows[0];
        const matches = await checkPassword(request.body.password, user?.password_hash || dummyHash);

        if (!user?.password_hash || !matches) {
            return reply.code(401).send({ success: false, message: "Wrong email or password" });
        }

        await createSession(reply, user.id);
        return { success: true, user: publicUser(user) };
    });

    fastify.post("/api/auth/google", {
        config: strict,
        schema: body({ credential: { type: "string", maxLength: 5000 } })
    }, async (request, reply) => {
        if (!clientId) {
            return reply.code(503).send({ success: false, message: "Google login is not set up yet" });
        }

        let info;
        try {
            const ticket = await google.verifyIdToken({ idToken: request.body.credential, audience: clientId });
            info = ticket.getPayload();
        } catch (error) {
            request.log.warn(error.message);
            return reply.code(401).send({ success: false, message: "Google login failed. Please try again." });
        }
        if (!info?.email || !info.email_verified) {
            return reply.code(401).send({ success: false, message: "Your Google email is not verified" });
        }

        const address = info.email.toLowerCase();
        let user = (await pool.query("SELECT id, name, email FROM users WHERE google_id = $1", [info.sub])).rows[0];

        if (!user) {
            const existing = (await pool.query("SELECT id, google_id FROM users WHERE email = $1", [address])).rows[0];
            // Google is only the authority for Gmail and Google Workspace addresses
            const authoritative = address.endsWith("@gmail.com") || Boolean(info.hd);

            if (existing && (existing.google_id || !authoritative)) {
                return reply.code(409).send({ success: false, message: "That email already has an account. Log in with your password." });
            }

            if (existing) {
                // Email signups are not verified, so someone else may have registered this
                // address first. The proven owner takes over: old password and logins are removed.
                user = (await pool.query(
                    "UPDATE users SET google_id = $1, password_hash = NULL WHERE id = $2 RETURNING id, name, email",
                    [info.sub, existing.id]
                )).rows[0];
                await pool.query("DELETE FROM sessions WHERE user_id = $1", [existing.id]);
            } else {
                user = (await pool.query(
                    `INSERT INTO users (email, name, google_id) VALUES ($1, $2, $3)
                     ON CONFLICT (email) DO NOTHING RETURNING id, name, email`,
                    [address, (info.name || address.split("@")[0]).slice(0, 60), info.sub]
                )).rows[0];
                if (!user) return reply.code(409).send({ success: false, message: "Please try again" });
            }
        }

        await createSession(reply, user.id);
        return { success: true, user: publicUser(user) };
    });

    fastify.post("/api/auth/logout", async (request, reply) => {
        await destroySession(request, reply);
        return { success: true };
    });
}

module.exports = authRoutes;
