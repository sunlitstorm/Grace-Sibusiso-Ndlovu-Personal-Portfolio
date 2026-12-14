
const { test } = require("node:test");
const assert = require("node:assert/strict");

// Current Braille character mappings
const brailleMap = {
    a: "⠁", b: "⠃", c: "⠉", d: "⠙", e: "⠑",
    f: "⠋", g: "⠛", h: "⠓", i: "⠊", j: "⠚",
    k: "⠅", l: "⠇", m: "⠍", n: "⠝", o: "⠕",
    p: "⠏", q: "⠟", r: "⠗", s: "⠎", t: "⠞",
    u: "⠥", v: "⠧", w: "⠺", x: "⠭", y: "⠽",
    z: "⠵",
    "1": "⠼⠁", "2": "⠼⠃", "3": "⠼⠉",
    "4": "⠼⠙", "5": "⠼⠑", "6": "⠼⠋",
    "7": "⠼⠛", "8": "⠼⠓", "9": "⠼⠊",
    "0": "⠼⠚",
    ".": "⠲", ",": "⠂", "!": "⠖", "?": "⠦",
    ":": "⠒", ";": "⠆", "-": "⠤", "'": "⠄",
    "\"": "⠶", "&": "⠯", "(": "⠶", ")": "⠶",
    "/": "⠌", "$": "⠈⠎", "%": "⠨⠴",
    " ": " "
};

function textToBraille(text) {
    return text
        .toLowerCase()
        .split("")
        .map(char => brailleMap[char] || char)
        .join("");
}

test("translates lowercase letters", () => {
    assert.equal(textToBraille("abc"), "⠁⠃⠉");
});

test("translates uppercase letters", () => {
    assert.equal(textToBraille("ABC"), "⠁⠃⠉");
});

test("translates numbers", () => {
    assert.equal(textToBraille("12"), "⠼⠁⠼⠃");
});

test("translates punctuation", () => {
    assert.equal(textToBraille("Hi!"), "⠓⠊⠖");
});

test("preserves spaces", () => {
    assert.equal(textToBraille("a b"), "⠁ ⠃");
});

test("preserves unsupported characters", () => {
    assert.equal(textToBraille("@"), "@");
});
