
/* =====================================
   GUFIACZ - ACCOUNT SYSTEM
   USERNAME + PASSWORD
===================================== */

console.log("GUFIACZ AUTH START");

const GUFIACZ_API =
    "https://lqqvclqibiczhojphwom.supabase.co/functions/v1/smooth-processor";

const GUFIACZ_PUBLIC_KEY =
    "sb_publishable_Cxq_G57X38Y4DaIjhRpl7w_fjqq4x1o";

const TOKEN_STORAGE = "gufiacz_session";

let currentUser = null;
let isLoading = false;

/* =====================================
   ELEMENTS
===================================== */

const overlay = document.getElementById("accountOverlay");
const usernameInput = document.getElementById("accountUsername");
const passwordInput = document.getElementById("accountPassword");

const loginButton = document.getElementById("loginButton");
const registerButton = document.getElementById("registerButton");
const skipButton = document.getElementById("skipAccountButton");
const logoutButton = document.getElementById("logoutButton");
const continueButton = document.getElementById("continueButton");

const formElement = document.getElementById("accountForm");
const loggedInElement = document.getElementById("accountLoggedIn");
const welcomeElement = document.getElementById("loggedInUsername");
const messageElement = document.getElementById("accountMessage");

/* =====================================
   CHECK HTML
===================================== */

if (
    !overlay ||
    !usernameInput ||
    !passwordInput ||
    !loginButton ||
    !registerButton ||
    !skipButton ||
    !formElement ||
    !loggedInElement ||
    !welcomeElement ||
    !messageElement
) {
    console.error("GUFIACZ: Missing HTML elements!");
    throw new Error("Account HTML elements not found.");
}

/* =====================================
   API REQUEST
===================================== */

async function accountRequest(action, extra = {}) {

    let response;

    try {

        response = await fetch(GUFIACZ_API, {
            method: "POST",

            headers: {
                "Content-Type": "application/json",
                "apikey": GUFIACZ_PUBLIC_KEY
            },

            body: JSON.stringify({
                action,
                ...extra
            })
        });

    } catch (error) {

        console.error("NETWORK ERROR:", error);

        throw new Error(
            "Cannot connect to Supabase. Check function and CORS."
        );
    }

    let result;

    const responseText = await response.text();

    try {
        result = JSON.parse(responseText);
    } catch {
        result = {
            error: responseText || "Empty server response."
        };
    }

    if (!response.ok) {

        console.error("SUPABASE ERROR:", {
            status: response.status,
            response: result
        });

        throw new Error(
            result.error ||
            result.message ||
            JSON.stringify(result) ||
            "Server error: " + response.status
        );
    }

    return result;
}

/* =====================================
   STATUS
===================================== */

function setMessage(message, error = false) {

    messageElement.textContent = message;

    messageElement.style.color =
        error ? "#ff6666" : "#75db85";
}

/* =====================================
   LOADING
===================================== */

function setLoading(value) {

    isLoading = value;

    loginButton.disabled = value;
    registerButton.disabled = value;

    loginButton.textContent =
        value ? "PLEASE WAIT..." : "LOG IN";

    registerButton.textContent =
        value ? "PLEASE WAIT..." : "CREATE ACCOUNT";
}

/* =====================================
   ACCOUNT UI
===================================== */

function updateAccountUI() {

    const loggedIn = Boolean(currentUser);

    formElement.hidden = loggedIn;
    loggedInElement.hidden = !loggedIn;

    if (loggedIn) {

        welcomeElement.textContent =
            "Welcome, " + currentUser.username + "!";

        skipButton.hidden = true;

    } else {

        skipButton.hidden = false;
    }
}

/* =====================================
   REGISTER
===================================== */

async function registerAccount() {

    if (isLoading) return;

    const username =
        usernameInput.value.trim().toLowerCase();

    const password =
        passwordInput.value;

    if (!/^[a-z0-9_]{3,20}$/.test(username)) {

        setMessage(
            "Username must contain 3-20 letters, numbers or underscores.",
            true
        );

        return;
    }

    if (password.length < 8 || password.length > 128) {

        setMessage(
            "Password must contain 8-128 characters.",
            true
        );

        return;
    }

    setLoading(true);
    setMessage("Creating account...");

    try {

        const result = await accountRequest("register", {
            username,
            password
        });

        if (!result.token || !result.username) {
            throw new Error(
                "Invalid server response. Missing token or username."
            );
        }

        localStorage.setItem(
            TOKEN_STORAGE,
            result.token
        );

        currentUser = {
            username: result.username
        };

        passwordInput.value = "";

        updateAccountUI();

        setMessage("Account created successfully!");

        overlay.style.display = "none";

    } catch (error) {

        console.error("REGISTER ERROR:", error);

        setMessage(error.message, true);

    } finally {

        setLoading(false);
    }
}

/* =====================================
   LOGIN
===================================== */

async function loginAccount() {

    if (isLoading) return;

    const username =
        usernameInput.value.trim().toLowerCase();

    const password =
        passwordInput.value;

    if (!username || !password) {

        setMessage("Enter your username and password.", true);
        return;
    }

    setLoading(true);
    setMessage("Logging in...");

    try {

        const result = await accountRequest("login", {
            username,
            password
        });

        if (!result.token || !result.username) {
            throw new Error(
                "Invalid server response. Missing token or username."
            );
        }

        localStorage.setItem(
            TOKEN_STORAGE,
            result.token
        );

        currentUser = {
            username: result.username
        };

        passwordInput.value = "";

        updateAccountUI();

        setMessage("Successfully logged in!");

        overlay.style.display = "none";

    } catch (error) {

        console.error("LOGIN ERROR:", error);

        setMessage(error.message, true);

    } finally {

        setLoading(false);
    }
}

/* =====================================
   LOGOUT
===================================== */

async function logoutAccount() {

    if (isLoading) return;

    const token =
        localStorage.getItem(TOKEN_STORAGE);

    logoutButton.disabled = true;

    try {

        if (token) {
            await accountRequest("logout", { token });
        }

        localStorage.removeItem(TOKEN_STORAGE);

        currentUser = null;

        updateAccountUI();

        overlay.style.display = "flex";

        setMessage("Successfully logged out.");

    } catch (error) {

        console.error("LOGOUT ERROR:", error);

        setMessage(error.message, true);

    } finally {

        logoutButton.disabled = false;
    }
}

/* =====================================
   GUEST MODE
===================================== */

function playAsGuest() {

    if (isLoading) return;

    currentUser = null;

    overlay.style.display = "none";

    setMessage("");
}

/* =====================================
   CONTINUE
===================================== */

function continueGame() {

    overlay.style.display = "none";
}

/* =====================================
   RESTORE SESSION
===================================== */

async function initializeAccountSystem() {

    const token =
        localStorage.getItem(TOKEN_STORAGE);

    if (!token) {

        currentUser = null;
        updateAccountUI();

        return;
    }

    try {

        const result = await accountRequest("me", {
            token
        });

        if (!result.username) {
            throw new Error("Invalid session response.");
        }

        currentUser = {
            username: result.username
        };

        updateAccountUI();

        overlay.style.display = "none";

    } catch (error) {

        console.warn("SESSION RESTORE ERROR:", error);

        localStorage.removeItem(TOKEN_STORAGE);

        currentUser = null;

        updateAccountUI();

        overlay.style.display = "flex";
    }
}

/* =====================================
   CLOUD SAVES
===================================== */

async function loadCloudSave() {

    const token =
        localStorage.getItem(TOKEN_STORAGE);

    if (!token || !currentUser) return null;

    const result = await accountRequest("load", {
        token
    });

    return result.save;
}

async function saveCloudData(saveData) {

    const token =
        localStorage.getItem(TOKEN_STORAGE);

    if (!token || !currentUser) return false;

    const result = await accountRequest("save", {
        token,
        save: saveData
    });

    return result.success;
}

/* =====================================
   PUBLIC API
===================================== */

window.GufiaczAccount = {

    getUser: () => currentUser,

    isLoggedIn: () => Boolean(currentUser),

    loadSave: loadCloudSave,

    save: saveCloudData,

    logout: logoutAccount
};

/* =====================================
   EVENTS
===================================== */

loginButton.addEventListener(
    "click",
    loginAccount
);

registerButton.addEventListener(
    "click",
    registerAccount
);

skipButton.addEventListener(
    "click",
    playAsGuest
);

if (logoutButton) {
    logoutButton.addEventListener(
        "click",
        logoutAccount
    );
}

if (continueButton) {
    continueButton.addEventListener(
        "click",
        continueGame
    );
}

passwordInput.addEventListener("keydown", event => {
    if (event.key === "Enter") {
        loginAccount();
    }
});

usernameInput.addEventListener("keydown", event => {
    if (event.key === "Enter") {
        passwordInput.focus();
    }
});

/* =====================================
   START
===================================== */

updateAccountUI();
initializeAccountSystem();

console.log("GUFIACZ AUTH FINISHED");