
/* =====================================
   GUFIACZ - FULLSCREEN ACCOUNT SYSTEM
   Username + Password
===================================== */

const SUPABASE_URL =
    "https://lqqvclqibiczhojphwom.supabase.co";

const SUPABASE_KEY =
    "sb_publishable_Cxq_G57X38Y4DaIjhRpl7w_fjqq4x1o";

const supabaseClient =
    window.supabase.createClient(
        SUPABASE_URL,
        SUPABASE_KEY
    );

let currentUser = null;
let accountMode = "login";

/* =====================================
   STYLES
===================================== */

const style = document.createElement("style");

style.textContent = `
#accountOverlay {
    position: fixed;
    inset: 0;
    z-index: 99999;
    background: #090909;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 20px;
    box-sizing: border-box;
    font-family: Arial, sans-serif;
    color: white;
}

#accountOverlay.hidden {
    display: none;
}

#accountFrame {
    width: 100%;
    max-width: 460px;
    padding: 35px;
    box-sizing: border-box;
    background: #151515;
    border: 1px solid #333;
    border-radius: 18px;
    text-align: center;
}

#accountFrame h1 {
    font-size: 32px;
    margin: 0 0 8px;
}

#accountFrame .accountSubtitle {
    color: #999;
    margin-bottom: 30px;
}

#accountFrame input {
    width: 100%;
    box-sizing: border-box;
    padding: 15px;
    margin-bottom: 12px;
    background: #242424;
    border: 1px solid #444;
    border-radius: 9px;
    color: white;
    font-size: 15px;
    outline: none;
}

#accountFrame input:focus {
    border-color: #888;
}

#accountFrame button {
    width: 100%;
    padding: 14px;
    margin-top: 10px;
    border: none;
    border-radius: 9px;
    font-weight: bold;
    cursor: pointer;
    background: #eee;
    color: #111;
    font-size: 14px;
}

#accountFrame button:disabled {
    opacity: .5;
    cursor: wait;
}

#accountRegister {
    background: #333 !important;
    color: white !important;
}

#accountSkip {
    background: transparent !important;
    color: #999 !important;
    border: 1px solid #333 !important;
}

#accountStatus {
    min-height: 18px;
    margin-top: 17px;
    font-size: 13px;
    color: #75db85;
    overflow-wrap: anywhere;
}

#accountToggle {
    position: fixed;
    top: 15px;
    right: 15px;
    z-index: 9998;
    padding: 11px 17px;
    background: #222;
    border: 1px solid #444;
    border-radius: 8px;
    color: white;
    cursor: pointer;
    font-weight: bold;
}

#accountToggle.hidden {
    display: none;
}

#accountUserLabel {
    position: fixed;
    top: 17px;
    right: 115px;
    z-index: 9998;
    color: white;
    font-size: 12px;
}

#accountLogout {
    background: #8b2929 !important;
    color: white !important;
}

@media(max-width: 500px) {
    #accountFrame {
        padding: 25px 20px;
    }
}
`;

document.head.appendChild(style);

/* =====================================
   ACCOUNT OVERLAY
===================================== */

const overlay = document.createElement("div");

overlay.id = "accountOverlay";

overlay.innerHTML = `
    <div id="accountFrame">

        <h1>GUFIACZ</h1>

        <div class="accountSubtitle">
            Your account. Your progress.
        </div>

        <div id="accountForm">

            <input
                id="accountUsername"
                type="text"
                placeholder="Username"
                maxlength="20"
                autocomplete="username"
            >

            <input
                id="accountPassword"
                type="password"
                placeholder="Password"
                autocomplete="current-password"
            >

            <button id="accountLogin">
                LOGIN
            </button>

            <button id="accountRegister">
                CREATE ACCOUNT
            </button>

        </div>

        <div id="accountLoggedIn" hidden>

            <h2 id="accountWelcome"></h2>

            <p>You are logged in.</p>

            <button id="accountLogout">
                LOG OUT
            </button>

        </div>

        <div id="accountStatus"></div>

        <button id="accountSkip">
            SKIP - PLAY AS GUEST
        </button>

    </div>
`;

document.body.appendChild(overlay);

/* =====================================
   ACCOUNT TOGGLE
===================================== */

const toggle = document.createElement("button");

toggle.id = "accountToggle";
toggle.textContent = "ACCOUNT";

document.body.appendChild(toggle);

const userLabel = document.createElement("div");

userLabel.id = "accountUserLabel";

document.body.appendChild(userLabel);

/* =====================================
   ELEMENTS
===================================== */

const usernameInput =
    document.getElementById("accountUsername");

const passwordInput =
    document.getElementById("accountPassword");

const loginButton =
    document.getElementById("accountLogin");

const registerButton =
    document.getElementById("accountRegister");

const logoutButton =
    document.getElementById("accountLogout");

const skipButton =
    document.getElementById("accountSkip");

const statusElement =
    document.getElementById("accountStatus");

const formElement =
    document.getElementById("accountForm");

const loggedInElement =
    document.getElementById("accountLoggedIn");

const welcomeElement =
    document.getElementById("accountWelcome");

/* =====================================
   USERNAME
===================================== */

function normalizeUsername(value) {
    return value.trim().toLowerCase();
}

function validUsername(value) {
    return /^[a-z0-9_]{3,20}$/.test(value);
}

/*
 Internal Supabase identifier.
 Players only use usernames.
 No email field is shown to players.
*/

function usernameToIdentifier(username) {
    return username + "@accounts.gufiacz.com";
}

/* =====================================
   STATUS
===================================== */

function setStatus(message, error = false) {
    statusElement.textContent = message;

    statusElement.style.color =
        error ? "#ff6666" : "#75db85";
}

/* =====================================
   LOADING
===================================== */

function setLoading(value) {
    loginButton.disabled = value;
    registerButton.disabled = value;

    loginButton.textContent =
        value ? "PLEASE WAIT..." : "LOGIN";

    registerButton.textContent =
        value ? "PLEASE WAIT..." : "CREATE ACCOUNT";
}

/* =====================================
   UI
===================================== */

function updateAccountUI() {
    const loggedIn = Boolean(currentUser);

    formElement.hidden = loggedIn;
    loggedInElement.hidden = !loggedIn;

    if (loggedIn) {
        const username =
            currentUser.user_metadata?.username ||
            "Player";

        welcomeElement.textContent =
            "Welcome, " + username + "!";

        userLabel.textContent =
            username;

        skipButton.hidden = true;
    } else {
        userLabel.textContent = "GUEST";
        skipButton.hidden = false;
    }

    toggle.textContent =
        loggedIn ? "ACCOUNT" : "LOGIN";
}

/* =====================================
   REGISTER
===================================== */

async function registerAccount() {
    const username =
        normalizeUsername(usernameInput.value);

    const password =
        passwordInput.value;

    if (!validUsername(username)) {
        setStatus(
            "Username: 3-20 letters, numbers or underscores.",
            true
        );
        return;
    }

    if (password.length < 6) {
        setStatus(
            "Password must have at least 6 characters.",
            true
        );
        return;
    }

    setLoading(true);

    try {
        const { data, error } =
            await supabaseClient.auth.signUp({
                email: usernameToIdentifier(username),
                password: password,
                options: {
                    data: {
                        username: username
                    }
                }
            });

        if (error) throw error;

        if (!data.session || !data.user) {
            throw new Error(
                "No session. Disable email confirmation in Supabase Auth."
            );
        }

        currentUser = data.user;

        const { error: profileError } =
            await supabaseClient
                .from("profiles")
                .insert({
                    user_id: currentUser.id,
                    username: username
                });

        if (profileError) throw profileError;

        updateAccountUI();

        setStatus("Account created successfully!");

        overlay.classList.add("hidden");

        passwordInput.value = "";

    } catch (error) {
        console.error(error);

        setStatus(
            error.message || "Registration failed.",
            true
        );
    } finally {
        setLoading(false);
    }
}

/* =====================================
   LOGIN
===================================== */

async function loginAccount() {
    const username =
        normalizeUsername(usernameInput.value);

    const password =
        passwordInput.value;

    if (!validUsername(username) || !password) {
        setStatus(
            "Enter your username and password.",
            true
        );
        return;
    }

    setLoading(true);

    try {
        const { data, error } =
            await supabaseClient.auth.signInWithPassword({
                email: usernameToIdentifier(username),
                password: password
            });

        if (error) throw error;

        currentUser = data.user;

        updateAccountUI();

        overlay.classList.add("hidden");

        setStatus("Successfully logged in!");

        passwordInput.value = "";

    } catch (error) {
        console.error(error);

        setStatus(
            "Incorrect username or password.",
            true
        );
    } finally {
        setLoading(false);
    }
}

/* =====================================
   LOGOUT
===================================== */

async function logoutAccount() {
    logoutButton.disabled = true;

    try {
        const { error } =
            await supabaseClient.auth.signOut();

        if (error) throw error;

        currentUser = null;

        updateAccountUI();

        overlay.classList.remove("hidden");

        setStatus("Logged out.");

    } catch (error) {
        console.error(error);

        setStatus("Logout failed.", true);
    } finally {
        logoutButton.disabled = false;
    }
}

/* =====================================
   GUEST MODE
===================================== */

function playAsGuest() {
    overlay.classList.add("hidden");
}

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

logoutButton.addEventListener(
    "click",
    logoutAccount
);

skipButton.addEventListener(
    "click",
    playAsGuest
);

toggle.addEventListener(
    "click",
    () => {
        overlay.classList.toggle("hidden");
    }
);

/* =====================================
   SESSION RESTORE
===================================== */

async function initializeAccountSystem() {
    try {
        const { data, error } =
            await supabaseClient.auth.getSession();

        if (error) throw error;

        currentUser =
            data.session?.user || null;

        updateAccountUI();

        if (currentUser) {
            overlay.classList.add("hidden");
        }

    } catch (error) {
        console.error(error);

        setStatus(
            "Could not connect to Supabase.",
            true
        );
    }
}

supabaseClient.auth.onAuthStateChange(
    (event, session) => {
        currentUser =
            session?.user || null;

        updateAccountUI();
    }
);

initializeAccountSystem();

console.log("GUFIACZ ACCOUNT SYSTEM READY");