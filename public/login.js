let signup = false;
const $ = (id) => document.getElementById(id);

async function send(url, data) {
    const response = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
    });
    const result = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(result.message || "Something went wrong. Please try again.");
    location.replace("./");
}

$("switch").addEventListener("click", () => {
    signup = !signup;
    $("title").textContent = signup ? "Create your account" : "Welcome back";
    $("subtitle").textContent = signup ? "Start your coding journey." : "Log in to continue learning.";
    $("submit").textContent = signup ? "Sign up" : "Log in";
    $("switch-text").textContent = signup ? "Already have an account?" : "New to CodeNest?";
    $("switch").textContent = signup ? "Log in" : "Create an account";
    $("name-field").hidden = !signup;
    $("name").required = signup;
    $("password").autocomplete = signup ? "new-password" : "current-password";
    $("error").textContent = "";
});

$("form").addEventListener("submit", async (event) => {
    event.preventDefault();
    $("error").textContent = "";
    $("submit").disabled = true;
    const data = { email: $("email").value, password: $("password").value };
    if (signup) data.name = $("name").value;
    try {
        await send(signup ? "/api/auth/signup" : "/api/auth/login", data);
    } catch (error) {
        $("error").textContent = error.message;
        $("submit").disabled = false;
    }
});

// Already logged in? Go straight to the app
fetch("/api/auth/me").then((response) => response.ok && location.replace("./"));

// The Google button appears only when a client ID is configured
fetch("/api/auth/config").then((r) => r.json()).then(({ googleClientId }) => {
    if (!googleClientId) return;
    const script = document.createElement("script");
    script.src = "https://accounts.google.com/gsi/client";
    script.onload = () => {
        google.accounts.id.initialize({
            client_id: googleClientId,
            callback: ({ credential }) =>
                send("/api/auth/google", { credential }).catch((error) => {
                    $("error").textContent = error.message;
                })
        });
        google.accounts.id.renderButton($("google-button"), {
            theme: "outline",
            size: "large",
            text: "continue_with",
            width: Math.min(320, $("form").offsetWidth)
        });
        $("divider").hidden = false;
    };
    document.head.appendChild(script);
});
