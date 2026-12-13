
const lessons = [
    {
        id: 1,
        courseId: 1,
        title: "Introduction to HTML",
        description: "Understand HTML and how websites work.",
        duration: "10 minutes"
    },
    {
        id: 2,
        courseId: 1,
        title: "HTML Document Structure",
        description: "Learn html, head and body tags.",
        duration: "15 minutes"
    },
    {
        id: 3,
        courseId: 1,
        title: "HTML Headings and Paragraphs",
        description: "Create headings and paragraphs.",
        duration: "12 minutes"
    },
    {
        id: 4,
        courseId: 2,
        title: "Introduction to CSS",
        description: "Understand how CSS styles websites.",
        duration: "10 minutes"
    },
    {
        id: 5,
        courseId: 2,
        title: "CSS Selectors",
        description: "Learn element, class and ID selectors.",
        duration: "15 minutes"
    },
    {
        id: 6,
        courseId: 3,
        title: "Introduction to JavaScript",
        description: "Understand JavaScript fundamentals.",
        duration: "12 minutes"
    }
];

async function lessonRoutes(fastify) {

    // Get lessons for a course
    fastify.get("/api/courses/:courseId/lessons", async (request, reply) => {
        const courseId = Number(request.params.courseId);

        if (!Number.isInteger(courseId) || courseId <= 0) {
            return reply.code(400).send({
                success: false,
                message: "Invalid course ID"
            });
        }

        const courseLessons = lessons.filter(
            lesson => lesson.courseId === courseId
        );

        return {
            success: true,
            total: courseLessons.length,
            lessons: courseLessons
        };
    });

    // Get one lesson
    fastify.get("/api/lessons/:id", async (request, reply) => {
        const lessonId = Number(request.params.id);

        if (!Number.isInteger(lessonId) || lessonId <= 0) {
            return reply.code(400).send({
                success: false,
                message: "Invalid lesson ID"
            });
        }

        const lesson = lessons.find(
            item => item.id === lessonId
        );

        if (!lesson) {
            return reply.code(404).send({
                success: false,
                message: "Lesson not found"
            });
        }

        return {
            success: true,
            lesson
        };
    });
}

module.exports = lessonRoutes;
