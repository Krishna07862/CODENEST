const pool = require("../db");
const { requireUser } = require("../session");

const code = { type: "string", maxLength: 50000 };

const schema = {
    body: {
        type: "object",
        additionalProperties: false,
        required: ["lessons", "points", "streak", "lastDate"],
        properties: {
            lessons: { type: "array", maxItems: 500, items: { type: "string", pattern: "^(html|css|javascript)-[0-9]{1,3}$" } },
            points: { type: "integer", minimum: 0, maximum: 10000000 },
            streak: { type: "integer", minimum: 0, maximum: 100000 },
            lastDate: { type: "string", maxLength: 10 },
            playground: {
                type: ["object", "null"],
                additionalProperties: false,
                properties: { html: code, css: code, js: code }
            }
        }
    }
};

async function progressRoutes(fastify) {
    fastify.get("/api/progress", { preHandler: requireUser }, async (request, reply) => {
        const result = await pool.query("SELECT data FROM progress WHERE user_id = $1", [request.user.id]);
        reply.header("Cache-Control", "no-store");
        return { success: true, progress: result.rows[0]?.data || null };
    });

    fastify.put("/api/progress", { preHandler: requireUser, schema }, async (request) => {
        await pool.query(
            `INSERT INTO progress (user_id, data) VALUES ($1, $2)
             ON CONFLICT (user_id) DO UPDATE SET data = $2, updated_at = now()`,
            [request.user.id, JSON.stringify(request.body)]
        );
        return { success: true };
    });
}

module.exports = progressRoutes;
