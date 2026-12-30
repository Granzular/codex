window.addEventListener("load", registerShowcase, false);

function typeShowcaseText(index, text) {
    const element = document.querySelector("#showcase-text");
    if (!element || index >= text.length) return;

    element.textContent += text[index];
    setTimeout(() => typeShowcaseText(index + 1, text), 100);
}

function registerShowcase() {
    typeShowcaseText(0, "Welcome to Codex Lab\n");
}
