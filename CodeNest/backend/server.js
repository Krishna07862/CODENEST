// Starts one worker per CPU core and restarts any worker that dies.
const path = require("path");
require("dotenv").config({ path: path.join(__dirname, ".env"), quiet: true });
const cluster = require("cluster");
const os = require("os");

const workers = Math.max(1, Number(process.env.WEB_CONCURRENCY) || os.availableParallelism());

if (cluster.isPrimary) {
    const migrate = require("./src/migrate");

    migrate().then(() => {
        let stopping = false;
        let ready = false;

        for (let i = 0; i < workers; i++) cluster.fork({ WORKER_COUNT: workers });

        cluster.on("listening", () => {
            if (!ready) {
                ready = true;
                const port = process.env.PORT || 3000;
                console.log(`CodeNest is running: http://localhost:${port} (${workers} workers)`);
            }
        });

        cluster.on("exit", (worker, code) => {
            if (stopping) return;
            console.error(`Worker ${worker.process.pid} stopped (code ${code}). Restarting...`);
            // Short delay so a permanent fault cannot cause a tight restart loop
            setTimeout(() => cluster.fork({ WORKER_COUNT: workers }), 1000);
        });

        const stop = () => {
            stopping = true;
            for (const worker of Object.values(cluster.workers)) worker.kill("SIGTERM");
            setTimeout(() => process.exit(0), 10000).unref();
        };
        process.on("SIGINT", stop);
        process.on("SIGTERM", stop);
    }).catch((error) => {
        console.error("Could not set up the database:", error.message || error.code);
        console.error("Check that PostgreSQL is running and backend/.env is correct.");
        process.exit(1);
    });
} else {
    require("./src/worker")();
}
