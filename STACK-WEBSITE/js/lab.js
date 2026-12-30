
// Select all C code blocks
const codeBlocks = document.querySelectorAll(".c-code");

// Keywords used in C programming
const keywords = [
    "int", "float", "char", "double",
    "if", "else", "return", "void",
    "while", "for", "do", "break",
    "continue", "switch", "case",
    "default", "const", "struct"
];

// Highlight the C code
codeBlocks.forEach(function (block) {

    // Get the original code text
    const originalCode = block.textContent;

    // Escape special HTML characters
    const escapedCode = originalCode.replace(/[&<>]/g, function (character) {
        return {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;"
        }[character];
    });

    // Highlight different parts of C code
    const highlightedCode = escapedCode.replace(
        /(\/\/[^\n]*|"(?:\\.|[^"\\])*"|\b\d+\b|\b(?:int|float|char|double|if|else|return|void|while|for|do|break|continue|switch|case|default|const|struct)\b|\b(?:printf|scanf|main)\b|#include)/g,
        function (match) {

            // Highlight comments
            if (match.startsWith("//")) {
                return '<span class="comment">' + match + '</span>';
            }

            // Highlight strings
            if (match.startsWith('"')) {
                return '<span class="string">' + match + '</span>';
            }

            // Highlight numbers
            if (/^\d+$/.test(match)) {
                return '<span class="number">' + match + '</span>';
            }

            // Highlight preprocessor statements
            if (match.startsWith("#")) {
                return '<span class="preprocessor">' + match + '</span>';
            }

            // Highlight C functions
            if (["printf", "scanf", "main"].includes(match)) {
                return '<span class="function">' + match + '</span>';
            }

            // Highlight C keywords
            return '<span class="keyword">' + match + '</span>';
        }
    );

    // Display highlighted code
    block.innerHTML = highlightedCode;
});


// COPY CODE BUTTONS

const copyButtons = document.querySelectorAll(".copy-btn");

copyButtons.forEach(function (button) {

    button.addEventListener("click", async function () {

        // Find the related code block
        const container = button.closest(".code-container");

        // Get code without HTML formatting
        const code = container.querySelector(".c-code").innerText;

        try {

            // Copy original code to clipboard
            await navigator.clipboard.writeText(code);

            button.textContent = "Copied!";

            // Restore button text
            setTimeout(function () {
                button.textContent = "Copy Code";
            }, 1500);

        } catch (error) {

            button.textContent = "Copy unavailable";

            setTimeout(function () {
                button.textContent = "Copy Code";
            }, 1500);

        }

    });

});
