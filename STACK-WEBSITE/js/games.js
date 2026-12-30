// Shuffle questions randomly
function shuffleQuestions(array) {
    const shuffled = [...array];

    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));

        [shuffled[i], shuffled[j]] =
            [shuffled[j], shuffled[i]];
    }

    return shuffled;
}
/* =========================================
   STACK PLAYGROUND - COMPLETE JAVASCRIPT
   4 GAMES | 50 QUESTIONS EACH
========================================= */

const activityCards = document.getElementById("activitiesSection");
const workspace = document.getElementById("activityWorkspace");
const activityContent = document.getElementById("activityContent");
const activityProgress = document.getElementById("activityProgress");
const backButton = document.getElementById("backButton");

let currentActivity = "";
let currentQuestion = 0;
let activeQuestions = [];
let activityScore = 0;
let activityFinished = false;
let timerInterval = null;
let timeLeft = 180;
let selectedDifficulty = "all";

let totalScore = Number(localStorage.getItem("stackTotalScore")) || 0;
let completedActivities = Number(localStorage.getItem("stackCompleted")) || 0;
let bestScore = Number(localStorage.getItem("stackBestScore")) || 0;

const $ = id => document.getElementById(id);

function updateDashboard() {
    if ($("totalScore")) $("totalScore").textContent = totalScore;
    if ($("completedActivities"))
        $("completedActivities").textContent = completedActivities;
    if ($("bestScore")) $("bestScore").textContent = bestScore;
}

updateDashboard();

function shuffle(array) {
    const result = [...array];
    for (let i = result.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [result[i], result[j]] = [result[j], result[i]];
    }
    return result;
}

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[char]);
}

/* =========================================
   QUESTION BANK 1 - QUICK MCQ (50)
========================================= */

const mcqTopics = [
    {
        q: "Which principle does a stack follow?",
        o: ["FIFO", "LIFO", "Random order", "Priority order"],
        a: 1,
        e: "A stack follows Last In, First Out (LIFO)."
    },
    {
        q: "Which operation inserts an element?",
        o: ["POP", "PEEK", "PUSH", "DISPLAY"],
        a: 2,
        e: "PUSH inserts an element at the top."
    },
    {
        q: "Which operation removes the top element?",
        o: ["PUSH", "POP", "PEEK", "SEARCH"],
        a: 1,
        e: "POP removes the most recently inserted element."
    },
    {
        q: "What does PEEK do?",
        o: ["Deletes all elements", "Adds an element", "Reads the top element", "Sorts the stack"],
        a: 2,
        e: "PEEK reads the top element without removing it."
    },
    {
        q: "What is stack underflow?",
        o: ["Pushing into a full stack", "Popping an empty stack", "Sorting a stack", "Displaying a stack"],
        a: 1,
        e: "Underflow occurs when POP is attempted on an empty stack."
    },
    {
        q: "What is stack overflow?",
        o: ["Popping an empty stack", "Pushing into a full stack", "Reading the top", "Displaying elements"],
        a: 1,
        e: "Overflow occurs when an insertion exceeds stack capacity."
    },
    {
        q: "What is the initial TOP value in a common array implementation?",
        o: ["0", "1", "-1", "MAX"],
        a: 2,
        e: "TOP is initialized to -1 to represent an empty stack."
    },
    {
        q: "Which data structure is used for function calls?",
        o: ["Queue", "Stack", "Graph", "Tree"],
        a: 1,
        e: "Function calls use a call stack to manage execution."
    },
    {
        q: "Which data structure is useful for undo operations?",
        o: ["Stack", "Queue", "Graph", "Array only"],
        a: 0,
        e: "Undo operations commonly use a stack to reverse recent actions."
    },
    {
        q: "Which traversal uses a stack?",
        o: ["DFS", "Level-order BFS only", "Linear search", "Bubble sort"],
        a: 0,
        e: "Depth-first search commonly uses a stack."
    }
];

const mcqPrompts = [
    "Choose the correct answer: ",
    "Test your stack knowledge: ",
    "Which statement is correct? ",
    "Identify the correct concept: ",
    "Answer this stack question: "
];

const mcqQuestions = [];

mcqTopics.forEach((topic, index) => {
    mcqPrompts.forEach((prompt, variation) => {
        mcqQuestions.push({
            question: prompt + topic.q,
            options: [...topic.o],
            answer: topic.a,
            explanation: topic.e,
            difficulty: variation === 0 ? "Easy" :
                variation <= 2 ? "Medium" : "Hard"
        });
    });
});

/* =========================================
   QUESTION BANK 2 - PREDICT OUTPUT (50)
========================================= */

const outputQuestions = [];

const outputCases = [
    { code: "stack[++top] = 10;\nprintf(\"%d\", stack[top]);", result: "10", why: "PUSH stores 10 at the top." },
    { code: "stack[++top] = 20;\nprintf(\"%d\", stack[top]);", result: "20", why: "The newly inserted value is 20." },
    { code: "stack[0] = 5;\nstack[1] = 8;\ntop = 1;\nprintf(\"%d\", stack[top]);", result: "8", why: "TOP is 1, so stack[1] is printed." },
    { code: "int top = 2;\ntop--;\nprintf(\"%d\", top);", result: "1", why: "Decrementing 2 gives 1." },
    { code: "int top = -1;\ntop++;\nprintf(\"%d\", top);", result: "0", why: "Incrementing -1 gives 0." },
    { code: "int stack[] = {4, 7, 9};\nint top = 2;\nprintf(\"%d\", stack[top-1]);", result: "7", why: "TOP minus one is index 1." },
    { code: "int stack[] = {3, 6, 9};\nint top = 2;\ntop--;\nprintf(\"%d\", stack[top]);", result: "6", why: "After POP, TOP becomes 1." },
    { code: "int top = -1;\nif(top == -1)\n printf(\"Empty\");", result: "Empty", why: "TOP equal to -1 means the stack is empty." },
    { code: "int top = 4;\nif(top == 4)\n printf(\"Full\");", result: "Full", why: "The condition is true because TOP is 4." },
    { code: "int stack[] = {2, 4, 6};\nint top = 2;\nprintf(\"%d\", stack[0]);", result: "2", why: "Array index 0 contains 2." }
];

const outputNumbers = [1, 2, 3, 4, 5];

outputNumbers.forEach((number, index) => {
    outputCases.forEach((item, variation) => {
        const code = item.code.replace(/\b(10|20|5|8|4|7|9|3|6|2)\b/g, value => {
            const n = Number(value);
            return String(n + (number - 1) * 10);
        });

        const result = item.result === "Empty" || item.result === "Full"
            ? item.result
            : String(Number(item.result) + (number - 1) * 10);

        outputQuestions.push({
            code: `#include <stdio.h>\n\nint main() {\n    int stack[10];\n    int top = -1;\n\n    ${code.replace(/\n/g, "\n    ")}\n\n    return 0;\n}`,
            question: "What is the output of this code?",
            options: shuffle([
                result,
                String(Number(result) + 1),
                String(Number(result) + 2),
                "0"
            ]),
            answer: 0,
            explanation: item.why,
            difficulty: index === 0 ? "Easy" : index <= 2 ? "Medium" : "Hard"
        });

        // Keep the correct answer aligned after option shuffling.
        const question = outputQuestions[outputQuestions.length - 1];
        question.answer = question.options.indexOf(result);
    });
});

/* =========================================
   QUESTION BANK 3 - BEAT THE CLOCK (50)
========================================= */

const clockQuestions = [];

const clockConcepts = [
    ["What does LIFO stand for?", ["Last In First Out", "Last In Final Out", "First In First Out", "First In Final Out"], 0, "LIFO means Last In, First Out."],
    ["Which operation adds an element?", ["POP", "PUSH", "PEEK", "TOP"], 1, "PUSH adds an element to the stack."],
    ["Which operation removes an element?", ["PUSH", "PEEK", "POP", "INSERT"], 2, "POP removes the top element."],
    ["Which operation reads the top without deleting it?", ["POP", "PUSH", "PEEK", "CLEAR"], 2, "PEEK reads the top without changing the stack."],
    ["What indicates an empty array-based stack?", ["TOP == MAX", "TOP == -1", "TOP == 1", "TOP == MAX - 1"], 1, "TOP is -1 when the stack is empty."],
    ["What is the usual time complexity of PUSH?", ["O(n)", "O(log n)", "O(1)", "O(n²)"], 2, "A basic PUSH operation takes constant time."],
    ["What is the usual time complexity of POP?", ["O(1)", "O(n)", "O(n²)", "O(log n)"], 0, "A basic POP operation takes constant time."],
    ["Which application uses a stack?", ["Function calls", "Printer queue", "Network routing only", "Round-robin scheduling"], 0, "Function calls are managed using a call stack."],
    ["Which expression checks for overflow in a stack of size MAX?", ["top == -1", "top == MAX - 1", "top == 0", "top < -1"], 1, "The final valid index is MAX - 1."],
    ["Which data structure is commonly used to check balanced parentheses?", ["Queue", "Stack", "Heap", "Graph"], 1, "A stack tracks opening brackets until matching closing brackets appear."]
];

for (let i = 0; i < 5; i++) {
    clockConcepts.forEach((item, index) => {
        clockQuestions.push({
            question: item[0] + ` (Practice set ${i + 1})`,
            options: [...item[1]],
            answer: item[2],
            explanation: item[3],
            difficulty: i === 0 ? "Easy" : i <= 2 ? "Medium" : "Hard"
        });
    });
}

/* =========================================
   QUESTION BANK 4 - FIND THE ERROR (50)
========================================= */

const errorQuestions = [];

const errorTemplates = [
    {
        title: "Find the incorrect line in this PUSH function.",
        lines: [
            "#define MAX 5",
            "int stack[MAX];",
            "int top = -1;",
            "void push(int value) {",
            "    if (top == MAX) {",
            '        printf("Overflow");',
            "        return;",
            "    }",
            "    stack[++top] = value;",
            "}"
        ],
        wrong: 4,
        explanation: "The overflow condition should be top == MAX - 1."
    },
    {
        title: "Find the incorrect line in this POP function.",
        lines: [
            "void pop() {",
            "    if (top == -1) {",
            '        printf("Underflow");',
            "        return;",
            "    }",
            "    printf(\"%d\", stack[top]);",
            "    top++;",
            "}"
        ],
        wrong: 6,
        explanation: "POP should decrement TOP using top--, not increment it."
    },
    {
        title: "Find the incorrect line in this PEEK function.",
        lines: [
            "void peek() {",
            "    if (top == -1) {",
            '        printf("Empty");',
            "        return;",
            "    }",
            "    printf(\"%d\", stack[top]);",
            "    top--;",
            "}"
        ],
        wrong: 6,
        explanation: "PEEK must not change TOP. Remove the top-- statement."
    },
    {
        title: "Find the incorrect line in this PUSH function.",
        lines: [
            "void push(int value) {",
            "    if (top == MAX - 1) {",
            '        printf("Overflow");',
            "        return;",
            "    }",
            "    stack[top] = value;",
            "    top++;",
            "}"
        ],
        wrong: 5,
        explanation: "The value must be placed at the incremented top index, or TOP must be incremented before assignment."
    },
    {
        title: "Find the incorrect line in this empty-stack check.",
        lines: [
            "int isEmpty() {",
            "    if (top == 0) {",
            "        return 1;",
            "    }",
            "    return 0;",
            "}"
        ],
        wrong: 1,
        explanation: "For this implementation, an empty stack is represented by top == -1."
    }
];

for (let set = 0; set < 10; set++) {
    errorTemplates.forEach((template, index) => {
        errorQuestions.push({
            question: template.title + ` (Code challenge ${set + 1})`,
            lines: [...template.lines],
            wrong: template.wrong,
            explanation: template.explanation,
            difficulty: set === 0 ? "Easy" : set <= 5 ? "Medium" : "Hard"
        });
    });
}

/* =========================================
   START BUTTONS
========================================= */

document.querySelectorAll(".start-btn").forEach(button => {
    button.addEventListener("click", () => {
        startActivity(button.dataset.activity);
    });
});

function startActivity(activity) {
    clearInterval(timerInterval);

    const banks = {
        mcq: mcqQuestions,
        output: outputQuestions,
        clock: clockQuestions,
        error: errorQuestions
    };

    if (!banks[activity]) return;

    currentActivity = activity;
    currentQuestion = 0;
    activityScore = 0;
    activityFinished = false;
    timeLeft = 180;

    activeQuestions = shuffle(banks[activity]);

    activityCards.hidden = true;
    workspace.hidden = false;

    window.scrollTo({ top: 0, behavior: "smooth" });

    activityContent.innerHTML = `
        <h2 class="activity-title">Choose Difficulty</h2>
        <p class="activity-description">Select your challenge level.</p>
        <div class="options-list">
            <button class="option-btn" data-level="all">All Levels</button>
            <button class="option-btn" data-level="Easy">Easy</button>
            <button class="option-btn" data-level="Medium">Medium</button>
            <button class="option-btn" data-level="Hard">Hard</button>
        </div>
    `;

    activityProgress.textContent = "50 questions available";

    document.querySelectorAll("[data-level]").forEach(button => {
        button.addEventListener("click", () => {
            selectedDifficulty = button.dataset.level;

            const bank = banks[activity];
            const filtered = selectedDifficulty === "all"
                ? bank
                : bank.filter(q => q.difficulty === selectedDifficulty);

            activeQuestions = shuffleQuestions(filtered);
            currentQuestion = 0;

            if (activity === "clock") {
                startClock();
            } else {
                renderCurrentQuestion();
            }
        });
    });
}

/* =========================================
   BACK TO PLAYGROUND
========================================= */

backButton.addEventListener("click", () => {
    clearInterval(timerInterval);
    workspace.hidden = true;
    activityCards.hidden = false;
    activityContent.innerHTML = "";
    window.scrollTo({ top: 0, behavior: "smooth" });
});

/* =========================================
   RESULTS AND SCORE
========================================= */


function finishActivity(message) {
    if (activityFinished) return;

    activityFinished = true;
    clearInterval(timerInterval);

    // Save scores separately in each visitor's browser
totalScore = Number(localStorage.getItem("stackTotalScore") || 0) + activityScore;

completedActivities =
    Number(localStorage.getItem("stackCompleted") || 0) + 1;

bestScore = Math.max(
    Number(localStorage.getItem("stackBestScore") || 0),
    activityScore
);

localStorage.setItem("stackTotalScore", totalScore);
localStorage.setItem("stackCompleted", completedActivities);
localStorage.setItem("stackBestScore", bestScore);

updateDashboard();

    activityProgress.textContent = "Activity completed";

    activityContent.innerHTML = `
        <div class="result-screen">
            <h2>Challenge Completed!</h2>
            <p>${escapeHTML(message)}</p>
            <h2>${activityScore} Points</h2>
            <p>Correct answers: ${Math.floor(activityScore / 10)} / ${activeQuestions.length}</p>
            <button class="action-btn" id="playAgainButton">Play Again</button>
            <button class="action-btn" id="homeButton">Back to Playground</button>
        </div>
    `;

    $("playAgainButton").addEventListener("click", () => {
        startActivity(currentActivity);
    });

    $("homeButton").addEventListener("click", () => backButton.click());
}

/* =========================================
   QUESTION RENDERER
========================================= */

function renderCurrentQuestion() {
    if (currentActivity === "mcq") renderMCQ();
    if (currentActivity === "output") renderOutput();
    if (currentActivity === "clock") renderClockQuestion();
    if (currentActivity === "error") renderError();
}

function renderQuestion(data, type) {
    const number = currentQuestion;
    const total = activeQuestions.length;

    activityContent.innerHTML = `
        <h2 class="activity-title">${type}</h2>
        <p class="activity-description">
            Difficulty: ${data.difficulty || "Medium"}
        </p>

        <div class="question-card">
            <div class="question-number">
                QUESTION ${number + 1} OF ${total}
            </div>

            ${data.code ? `
                <div class="code-display">
                    <pre>${escapeHTML(data.code)}</pre>
                </div>
            ` : ""}

            <div class="question-text">${escapeHTML(data.question)}</div>

            <div class="options-list">
                ${data.options.map((option, index) => `
                    <button class="option-btn" data-answer="${index}">
                        ${String.fromCharCode(65 + index)}. ${escapeHTML(option)}
                    </button>
                `).join("")}
            </div>

            <div class="feedback-box" id="feedbackBox" hidden>
                <p id="feedbackText"></p>
                <button class="action-btn next-btn" id="nextQuestionButton">
                    ${number === total - 1 ? "See Results" : "Next Question →"}
                </button>
            </div>
        </div>
    `;

    activityProgress.textContent = `Question ${number + 1} / ${total}`;

    document.querySelectorAll(".option-btn").forEach(button => {
        button.addEventListener("click", () => {
            if (activityFinished || button.disabled) return;

            const selected = Number(button.dataset.answer);
            const correct = selected === data.answer;

            document.querySelectorAll(".option-btn").forEach(option => {
                option.disabled = true;
                if (Number(option.dataset.answer) === data.answer) {
                    option.classList.add("correct");
                }
            });

            if (correct) {
                activityScore += 10;
            } else {
                button.classList.add("wrong");
            }

            $("feedbackText").textContent =
                (correct ? "Correct! " : "Incorrect. ") + data.explanation;

            $("feedbackBox").hidden = false;
        });
    });

    $("nextQuestionButton").addEventListener("click", () => {
        if (currentQuestion < total - 1) {
            currentQuestion++;
            renderCurrentQuestion();
        } else {
            finishActivity("You completed the question set. Great work!");
        }
    });
}

/* =========================================
   GAME 1 - QUICK MCQ
========================================= */

function renderMCQ() {
    renderQuestion(activeQuestions[currentQuestion], "Quick MCQ Challenge");
}

/* =========================================
   GAME 2 - PREDICT OUTPUT
========================================= */

function renderOutput() {
    renderQuestion(activeQuestions[currentQuestion], "Predict the Output");
}

/* =========================================
   GAME 3 - BEAT THE CLOCK
========================================= */

function startClock() {
    currentQuestion = 0;
    activityScore = 0;
    timeLeft = 180;
    activityFinished = false;

    renderClockQuestion();

    timerInterval = setInterval(() => {
        timeLeft--;

        const timer = $("timerValue");
        if (timer) timer.textContent = timeLeft;

        if (timeLeft <= 0) {
            finishActivity("Time is up! Try again to improve your score.");
        }
    }, 1000);
}

function renderClockQuestion() {
    renderQuestion(activeQuestions[currentQuestion], "Beat the Clock");

    const title = document.querySelector(".activity-title");

    title.insertAdjacentHTML("afterend", `
        <div class="timer-display">
            <span id="timerValue">${timeLeft}</span>
            <span style="font-size:18px;">seconds</span>
        </div>
        <p class="timer-note">
            Answer ${activeQuestions.length} questions before time runs out!
        </p>
    `);
}

/* =========================================
   GAME 4 - FIND THE ERROR
========================================= */

function renderError() {
    const data = activeQuestions[currentQuestion];

    activityProgress.textContent =
        `Question ${currentQuestion + 1} / ${activeQuestions.length}`;

    activityContent.innerHTML = `
        <h2 class="activity-title">Find the Error</h2>
        <p class="activity-description">
            Difficulty: ${data.difficulty}
        </p>

        <div class="question-card">
            <div class="question-number">
                QUESTION ${currentQuestion + 1} OF ${activeQuestions.length}
            </div>

            <div class="question-text">${escapeHTML(data.question)}</div>

            <div class="code-display" id="errorCode">
                ${data.lines.map((line, index) => `
                    <button class="code-line" data-line="${index}">
                        ${index + 1}. ${escapeHTML(line)}
                    </button>
                `).join("")}
            </div>

            <button class="action-btn" id="checkError">Submit Answer</button>

            <div class="feedback-box" id="errorFeedback" hidden>
                <p id="errorFeedbackText"></p>
                <button class="action-btn next-btn" id="nextErrorQuestion">
                    ${currentQuestion === activeQuestions.length - 1 ? "See Results" : "Next Question →"}
                </button>
            </div>
        </div>
    `;

    let selectedLine = -1;

    document.querySelectorAll(".code-line").forEach(button => {
        button.addEventListener("click", () => {
            if (activityFinished) return;

            document.querySelectorAll(".code-line").forEach(line => {
                line.classList.remove("selected");
            });

            button.classList.add("selected");
            selectedLine = Number(button.dataset.line);
        });
    });

    $("checkError").addEventListener("click", () => {
        if (selectedLine === -1) {
            $("errorFeedback").hidden = false;
            $("errorFeedbackText").textContent = "Select a line first.";
            return;
        }

        document.querySelectorAll(".code-line").forEach(line => {
            line.disabled = true;
        });

        $("checkError").disabled = true;

        const correct = selectedLine === data.wrong;

        if (correct) {
            activityScore += 10;
        }

        $("errorFeedbackText").textContent =
            (correct ? "Correct! " : "Not quite. ") + data.explanation;

        $("errorFeedback").hidden = false;
    });

    $("nextErrorQuestion").addEventListener("click", () => {
        if (currentQuestion < activeQuestions.length - 1) {
            currentQuestion++;
            renderError();
        } else {
            finishActivity("You completed the Find the Error challenge!");
        }
    });
}
localStorage.removeItem("stackTotalScore");
localStorage.removeItem("stackCompleted");
localStorage.removeItem("stackBestScore");