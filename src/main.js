let appcont = [
    `
    <h1>About CSAnywhere</h1>
    <pre>Definition: The power of working like a pro on any device that supports web technology.</pre>
    <hr>
    <h3>Here is how to use CSAnywhere, it is easy!</h3>
    <p>1. Sign in with your profile file. Any file extension is supported, it only needs the correct file format.</p>
    <p>2. Click on the app you want to launch.</p>
    <p>3. Enjoy the app!</p>
    <h3>Yes, I know its very simple and looks like its useless, but if you are a power user, you dont need to do complex things to do your power-user things on your already power-user CSAnywhere install.</h3>
    <p>Thats all you need to know, enjoy!</p>
    `
];

const profileInput = document.getElementById("profile-input");
const signinButton = document.getElementById("signin-button");

const SPLASH_MS = 1100;
const DESPLASH_MS = 800;

let splashEl = null;
let splashNameEl = null;
let appViewEl = null;
let appContentEl = null;
let appCloseEl = null;
let currentAppName = "";
let launching = false;
let closing = false;

function ensureSplash() {
    if (splashEl) {
        return splashEl;
    }

    splashEl = document.createElement("div");
    splashEl.className = "splash";
    splashEl.innerHTML = `
        <div class="splash-name"></div>
        <div class="splash-loading"><span></span><span></span><span></span></div>
    `;
    document.body.appendChild(splashEl);

    splashNameEl = splashEl.querySelector(".splash-name");
    return splashEl;
}

function ensureAppView() {
    if (appViewEl) {
        return appViewEl;
    }

    appViewEl = document.createElement("div");
    appViewEl.className = "app-view";

    appContentEl = document.createElement("div");
    appContentEl.className = "app-content";

    appCloseEl = document.createElement("button");
    appCloseEl.className = "app-close";
    appCloseEl.textContent = "\u2715";
    appCloseEl.title = "Close";
    appCloseEl.setAttribute("aria-label", "Close");
    appCloseEl.addEventListener("click", closeApp);

    appViewEl.appendChild(appCloseEl);
    appViewEl.appendChild(appContentEl);
    document.body.appendChild(appViewEl);
    return appViewEl;
}

function showSplash(name) {
    ensureSplash();
    currentAppName = name;
    splashNameEl.textContent = name;
    splashEl.classList.add("show");
}

function hideSplash() {
    if (splashEl) {
        splashEl.classList.remove("show");
    }
}

function launchApp(index) {
    if (launching || closing) {
        return;
    }

    const html = appcont[index];
    if (html == null || String(html).trim() === "") {
        return;
    }

    const tiles = [...document.querySelectorAll(".grid-item")];
    const tile = tiles[index];
    const name = tile ? tile.textContent.trim() : `App ${index + 1}`;

    launching = true;
    showSplash(name);

    setTimeout(() => {
        ensureAppView();
        appContentEl.innerHTML = html;
        hideSplash();
        appViewEl.classList.add("show");
        launching = false;
    }, SPLASH_MS);
}

function closeApp() {
    if (closing || launching) {
        return;
    }

    closing = true;
    showSplash(currentAppName);

    setTimeout(() => {
        window.location.href = "./home.html";
    }, DESPLASH_MS);
}

document.addEventListener("click", (e) => {
    if (signinButton && e.target === signinButton) {
        window.location.href = "./home.html";
        return;
    }

    const tile = e.target.closest ? e.target.closest(".grid-item") : null;
    if (!tile) {
        return;
    }

    const tiles = [...document.querySelectorAll(".grid-item")];
    launchApp(tiles.indexOf(tile));
});

document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && appViewEl && appViewEl.classList.contains("show")) {
        closeApp();
    }
});
