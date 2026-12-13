const pool = require("../db");

const TTL = 60 * 1000;
let cache = null;
let cachedAt = 0;

// The course list rarely changes, so it is read from the database once a minute
async function allCourses() {
    if (!cache || Date.now() - cachedAt > TTL) {
        cache = (await pool.query("SELECT * FROM courses ORDER BY id")).rows;
        cachedAt = Date.now();
    }
    return cache;
}

async function courseRoutes(fastify) {
    fastify.get("/api/courses", async () => ({ success: true, courses: await allCourses() }));

    fastify.get("/api/courses/:id", {
        schema: { params: { type: "object", properties: { id: { type: "integer", minimum: 1 } } } }
    }, async (request, reply) => {
        const course = (await allCourses()).find((item) => Number(item.id) === request.params.id);
        if (!course) return reply.code(404).send({ success: false, message: "Course not found" });
        return { success: true, course };
    });
}

module.exports = courseRoutes;
