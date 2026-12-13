const crypto = require("crypto");
const pool = require("./db");

const COOKIE = "codenest_session";
const DAYS = 30;

// Only a hash of the token is stored, so a leaked database cannot be used to log in
const hashToken = (token) => crypto.createHash("sha256").update(token).digest("hex");

const cookieOptions = () => ({
    path: "/",
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production"
});

async function createSession(reply, userId) {
    const token = crypto.randomBytes(32).toString("base64url");
    await pool.query(
        "INSERT INTO sessions (token_hash, user_id, expires_at) VALUES ($1, $2, now() + make_interval(days => $3))",
        [hashToken(token), userId, DAYS]
    );
    reply.setCookie(COOKIE, token, { ...cookieOptions(), maxAge: DAYS * 86400 });
}

async function destroySession(request, reply) {
    const token = request.cookies[COOKIE];
    if (token) await pool.query("DELETE FROM sessions WHERE token_hash = $1", [hashToken(token)]);
    reply.clearCookie(COOKIE, cookieOptions());
}

async function requireUser(request, reply) {
    const token = request.cookies[COOKIE];
    if (token) {
        const result = await pool.query(
            `SELECT u.id, u.email, u.name FROM sessions s
             JOIN users u ON u.id = s.user_id
             WHERE s.token_hash = $1 AND s.expires_at > now()`,
            [hashToken(token)]
        );
        if (result.rows[0]) {
            request.user = result.rows[0];
            return;
        }
    }
    return reply.code(401).send({ success: false, message: "Please log in" });
}

module.exports = { createSession, destroySession, requireUser };
