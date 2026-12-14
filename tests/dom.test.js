
const { test } = require("node:test");
const assert = require("node:assert/strict");
const { JSDOM, VirtualConsole } = require("jsdom");
const fs = require("node:fs");
const path = require("node:path");

const html = fs.readFileSync(
    path.join(__dirname, "../index.html"),
    "utf8"
);

const script = fs.readFileSync(
    path.join(__dirname, "../script.js"),
    "utf8"
);

function createPage(extraHTML = "") {
    const dom = new JSDOM(
        html.replace("</body>", `${extraHTML}</body>`),
        {
            runScripts: "outside-only",
            pretendToBeVisual: true,
            virtualConsole: new VirtualConsole()
        }
    );

    dom.window.eval(script);

    return dom;
}

test("dark mode toggles correctly", () => {
    const dom = createPage();
    const { document } = dom.window;
    const button = document.getElementById("themeToggle");

    button.click();

    assert.equal(document.body.classList.contains("dark-mode"), true);
    assert.equal(button.textContent, "Light mode");

    button.click();

    assert.equal(document.body.classList.contains("dark-mode"), false);
    assert.equal(button.textContent, "Dark mode");

    dom.window.close();
});

test("Braille mode toggles correctly", () => {
    const dom = createPage();
    const { document } = dom.window;
    const button = document.getElementById("brailleToggle");

    button.click();

    assert.equal(document.body.classList.contains("braille-mode"), true);
    assert.equal(button.textContent, "English View");
    assert.equal(button.getAttribute("aria-pressed"), "true");

    button.click();

    assert.equal(document.body.classList.contains("braille-mode"), false);
    assert.equal(button.textContent, "Braille View");
    assert.equal(button.getAttribute("aria-pressed"), "false");

    dom.window.close();
});

test("Braille mode translates text and restores original content", () => {
    const dom = createPage(
        '<p class="braille-text">Hello</p>'
    );

    const { document } = dom.window;
    const heading = document.querySelectorAll(".braille-text");
    const testHeading = heading[heading.length - 1];
    const button = document.getElementById("brailleToggle");

    button.click();
    assert.equal(testHeading.textContent, "⠓⠑⠇⠇⠕");

    button.click();
    assert.equal(testHeading.textContent, "Hello");

    dom.window.close();
});

test("leadership accordion opens and closes items", () => {
    const dom = createPage();
    const { document } = dom.window;
    const items = document.querySelectorAll(".leadership-item");

    if (items.length === 0) {
        dom.window.close();
        return;
    }

    const firstItem = items[0];
    const trigger = firstItem.querySelector(".leadership-trigger");

    trigger.click();

    assert.equal(firstItem.classList.contains("is-open"), true);
    assert.equal(trigger.getAttribute("aria-expanded"), "true");

    trigger.click();

    assert.equal(firstItem.classList.contains("is-open"), false);
    assert.equal(trigger.getAttribute("aria-expanded"), "false");

    dom.window.close();
});
