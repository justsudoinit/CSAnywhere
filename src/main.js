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
    `,
    `
    <h1>TEST APP H1</h1>
    <h2>TEST APP H2</h2>
    <h3>TEST APP H3</h3>
    <h4>TEST APP H4</h4>
    <h5>TEST APP H5</h5>
    <h6>TEST APP H6</h6>
    <p>TEST APP P</p>
    <pre>TEST APP PRE</pre>
    <button>TEST APP BUTTON</button>
    <input type="text" placeholder="TEST APP INPUT"/>
    <div class="grid">
        <div class="grid-item">TEST APP GRID ITEM 1</div>
        <div class="grid-item">TEST APP GRID ITEM 2</div>
        <div class="grid-item">TEST APP GRID ITEM 3</div>
        <div class="grid-item">TEST APP GRID ITEM 4</div>
        <div class="grid-item">TEST APP GRID ITEM 5</div>
        <div class="grid-item">TEST APP GRID ITEM 6</div>
    </div>
    `,
    `
    <h1>Calculator</h1>
    <p>Use the calculator below to perform basic arithmetic operations.</p>
    <input type="text" id="calc-input" placeholder="Enter expression" />
    <button type="button" id="calc-eval">Evaluate</button>
    <p id="calc-result"></p>

    <script>
        document.getElementById('calc-eval').addEventListener('click', function() {
            const raw = document.getElementById('calc-input').value.replace(/\\s+/g, '');
            const resultEl = document.getElementById('calc-result');

            if (!raw || !/^[0-9+\\-*/().]+$/.test(raw)) {
                resultEl.textContent = 'Error: Invalid expression';
                return;
            }

            try {
                const tokens = raw.match(/(\\d+\\.?\\d*|\\.\\d+|[+\\-*/()])/g);
                let pos = 0;

                function parseExpr() {
                    let left = parseTerm();
                    while (tokens[pos] === '+' || tokens[pos] === '-') {
                        const op = tokens[pos++];
                        const right = parseTerm();
                        left = op === '+' ? left + right : left - right;
                    }
                    return left;
                }

                function parseTerm() {
                    let left = parseFactor();
                    while (tokens[pos] === '*' || tokens[pos] === '/') {
                        const op = tokens[pos++];
                        const right = parseFactor();
                        if (op === '/' && right === 0) throw new Error();
                        left = op === '*' ? left * right : left / right;
                    }
                    return left;
                }

                function parseFactor() {
                    if (tokens[pos] === '+') {
                        pos++;
                        return parseFactor();
                    }
                    if (tokens[pos] === '-') {
                        pos++;
                        return -parseFactor();
                    }
                    if (tokens[pos] === '(') {
                        pos++;
                        const val = parseExpr();
                        if (tokens[pos++] !== ')') throw new Error();
                        return val;
                    }
                    const num = parseFloat(tokens[pos++]);
                    if (isNaN(num)) throw new Error();
                    return num;
                }

                const res = parseExpr();
                if (pos !== tokens.length || !Number.isFinite(res)) throw new Error();
                resultEl.textContent = 'Result: ' + res;
            } catch (e) {
                resultEl.textContent = 'Error: Invalid expression';
            }
        });
    <\/script>
    `,
    `
    <iframe src="https://puginarug.com/" width="900" height="700"></iframe>
    `
];

let elements = [
    document.getElementById("profile-input"),
    document.getElementById("signin-button"),
];

const SPLASH_MS = 2500;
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

        appContentEl.querySelectorAll("script").forEach((oldScript) => {
            const newScript = document.createElement("script");
            Array.from(oldScript.attributes).forEach((attr) => newScript.setAttribute(attr.name, attr.value));
            newScript.textContent = oldScript.textContent;
            oldScript.parentNode.replaceChild(newScript, oldScript);
        });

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
    if (elements[1] && e.target === elements[1]) {
        let file = elements[0].files[0];
        if (file) { window.location.href = "./home.html"; };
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