const path = require("path");
const pool = require("./db");

const isProduction = process.env.NODE_ENV === "production";

module.exports = async function startWorker() {
    const fastify = require("fastify")({
        logger: { level: process.env.LOG_LEVEL || "warn" },
        bodyLimit: 200 * 1024,
        requestTimeout: 15000,
        trustProxy: process.env.TRUST_PROXY === "true" ? 1 : false
    });

    // Refuse new work when overloaded, instead of running out of memory
    await fastify.register(require("@fastify/under-pressure"), {
        maxEventLoopDelay: 1000,
        maxHeapUsedBytes: 450 * 1024 * 1024,
        retryAfter: 10
    });
    await fastify.register(require("@fastify/cookie"));

    if (process.env.RATE_LIMIT !== "off") {
        // Counted per worker process and per IP address
        await fastify.register(require("@fastify/rate-limit"), {
            max: 600,
            timeWindow: "1 minute"
        });
    }

    fastify.addHook("onRequest", async (request, reply) => {
        reply.header("X-Content-Type-Options", "nosniff");
        reply.header("X-Frame-Options", "DENY");
        // Google Sign-In needs the page origin to be sent
        reply.header("Referrer-Policy", "strict-origin-when-cross-origin");
        if (isProduction) reply.header("Strict-Transport-Security", "max-age=31536000");

        // Block other websites from sending changes on a user's behalf
        if (!["GET", "HEAD", "OPTIONS"].includes(request.method)) {
            const origin = request.headers.origin;
            let sameSite = true;
            if (origin) {
                try {
                    const originHost = new URL(origin).host;
sameSite = originHost === request.host || originHost === "moonlit-semolina-489c31.netlify.app";
                } catch {
                    sameSite = false;
                }
            }
            const isJson = (request.headers["content-type"] || "").startsWith("application/json");
            if (!sameSite || !isJson) {
                return reply.code(403).send({ success: false, message: "Request blocked" });
            }
        }
    });

    fastify.setErrorHandler((error, request, reply) => {
        const status = error.statusCode || 500;
        if (status >= 500) request.log.error(error);
        reply.code(status).send({
            success: false,
            message: status >= 500 ? "Something went wrong. Please try again." : error.message
        });
    });

    // Only the public folder is served, so backend files and .env stay private
    await fastify.register(require("@fastify/static"), {
        root: path.join(__dirname, "..", "..", "public")
    });

    fastify.register(require("./routes/health"));
    fastify.register(require("./routes/auth"));
    fastify.register(require("./routes/progress"));
    fastify.register(require("./routes/courses"));
    fastify.register(require("./routes/lessons"));

    // Remove expired logins once an hour
    setInterval(() => {
        pool.query("DELETE FROM sessions WHERE expires_at < now()")
            .catch((error) => fastify.log.error(error));
    }, 60 * 60 * 1000).unref();

    let closing = false;
    const close = async () => {
        if (closing) return;
        closing = true;
        setTimeout(() => process.exit(1), 8000).unref();
        await fastify.close();
        await pool.end();
        process.exit(0);
    };
    process.on("SIGTERM", close);
    process.on("SIGINT", close);

    try {
        await fastify.listen({
            port: Number(process.env.PORT) || 3000,
            host: process.env.HOST || "127.0.0.1"
        });
    } catch (error) {
        fastify.log.error(error);
        process.exit(1);
    }
};
