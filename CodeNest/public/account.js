// Checks the login, loads this user's saved progress, then starts the app
(function () {
    const KEYS = {
        lessons: "codenestQuizLessonsV2",
        points: "codenestPoints",
        playground: "codenestPlayground",
        streak: "codenestStreak",
        lastDate: "codenestLastDate"
    };
    const OWNER = "codenestOwner";
    const DIRTY = "codenestUnsaved";
    let timer;
    let saved = "";
    let user;

    function readJSON(key, fallback) {
        try {
            return JSON.parse(localStorage.getItem(key)) ?? fallback;
        } catch {
            return fallback;
        }
    }

    function clearLocal() {
        Object.values(KEYS).forEach((key) => localStorage.removeItem(key));
        localStorage.removeItem(OWNER);
        localStorage.removeItem(DIRTY);
    }

    function snapshot() {
        const draft = readJSON(KEYS.playground, null);
        const clip = (text) => String(text || "").slice(0, 50000);
        return {
            lessons: readJSON(KEYS.lessons, []),
            points: Number(localStorage.getItem(KEYS.points)) || 0,
            streak: Number(localStorage.getItem(KEYS.streak)) || 0,
            lastDate: localStorage.getItem(KEYS.lastDate) || "",
            playground: draft && { html: clip(draft.html), css: clip(draft.css), js: clip(draft.js) }
        };
    }

    async function push() {
        clearTimeout(timer);
        try {
            const sent = JSON.stringify(snapshot());
            const response = await fetch("/api/progress", {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: sent
            });
            if (response.status === 401) return location.replace("login.html");
            if (!response.ok) throw new Error("Save failed");
            saved = sent;
            if (sent === JSON.stringify(snapshot())) localStorage.removeItem(DIRTY);
        } catch {
            timer = setTimeout(push, 15000); // offline or server busy: retry
        }
    }

    // script.js calls this after anything changes
    window.syncProgress = function () {
        if (JSON.stringify(snapshot()) === saved) return;
        localStorage.setItem(DIRTY, "1");
        clearTimeout(timer);
        timer = setTimeout(push, 1500);
    };

    window.logout = async function () {
        await push();
        if (localStorage.getItem(DIRTY) && !confirm("Your latest progress is not saved yet. Log out anyway?")) return;
        try {
            const response = await fetch("/api/auth/logout", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: "{}"
            });
            if (!response.ok) throw new Error();
        } catch {
            alert("Could not log out. Check your connection and try again.");
            return;
        }
        clearTimeout(timer);
        clearLocal();
        location.replace("login.html");
    };

    async function getJSON(url) {
        const response = await fetch(url);
        if (response.status === 401) {
            location.replace("login.html");
            return new Promise(() => {});
        }
        if (!response.ok) throw new Error("Request failed");
        return response.json();
    }

    async function start() {
        try {
            user = (await getJSON("/api/auth/me")).user;
            const { progress } = await getJSON("/api/progress");
            const owner = localStorage.getItem(OWNER);

            // Never mix one person's progress into another person's account
            if (owner && owner !== user.id) clearLocal();

            const unsaved = localStorage.getItem(DIRTY) && owner === user.id;
            if (progress && !unsaved) {
                localStorage.setItem(KEYS.lessons, JSON.stringify(progress.lessons));
                localStorage.setItem(KEYS.points, progress.points);
                localStorage.setItem(KEYS.streak, progress.streak);
                localStorage.setItem(KEYS.lastDate, progress.lastDate);
                if (progress.playground) {
                    localStorage.setItem(KEYS.playground, JSON.stringify(progress.playground));
                }
            }
            localStorage.setItem(OWNER, user.id);
            if (progress && !unsaved) saved = JSON.stringify(snapshot());

            document.getElementById("user-name").textContent = user.name;
            const script = document.createElement("script");
            script.src = "script.js";
            // A first login also uploads progress made before accounts existed
            script.onload = () => window.syncProgress();
            document.body.appendChild(script);
            document.body.classList.remove("loading");
        } catch {
            document.body.classList.remove("loading");
            const toast = document.getElementById("toast");
            toast.textContent = "Cannot reach the server. Please refresh the page.";
            toast.classList.add("show");
        }
    }

    start();
})();
