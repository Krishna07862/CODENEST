
async function healthRoutes(fastify) {
    // Health check endpoint
    fastify.get("/health", async (request, reply) => {
        return {
            success: true,
            status: "OK",
            application: "CodeNest",
            message: "CodeNest API is healthy!",
            timestamp: new Date().toISOString()
        };
    });
}

module.exports = healthRoutes;
