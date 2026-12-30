
/* =========================================
   STACK SIMULATOR
   AUTOMATIC ROBOT DEMONSTRATION
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    const CAPACITY = 4;
    const VALUES = [10, 20, 30, 40];

    let stack = [];
    let isRunning = false;

    // HTML elements
    const stackContainer = document.getElementById("stackContainer");
    const topIndicator = document.getElementById("topIndicator");
    const stackStatus = document.getElementById("stackStatus");
    const taskExplanation = document.getElementById("taskExplanation");
    const operationTitle = document.getElementById("operationTitle");
    const replayButton = document.getElementById("replayButton");

    // Check required HTML elements
    if (
        !stackContainer ||
        !topIndicator ||
        !stackStatus ||
        !taskExplanation ||
        !replayButton
    ) {
        console.error("Simulator HTML elements are missing.");
        return;
    }

    // Create robot controller
    const robot = new StackRobot();

    function wait(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }

    // Update TOP and stack status
    function updateStackInfo() {

        const top = stack.length
            ? stack[stack.length - 1]
            : "EMPTY";

        topIndicator.textContent =
            stack.length > 0 ? "TOP ↓ " + top : "TOP ↓ EMPTY";

        stackStatus.textContent =
            stack.length > 0
                ? "Stack contains " + stack.length + " of 4 elements"
                : "Stack is empty";

    }

    // Update current operation explanation
    function explain(title, message) {

        operationTitle.textContent = title;
        taskExplanation.textContent = message;

    }

    // Draw stack blocks
    function renderStack() {

        stackContainer.innerHTML = "";

        stack.forEach((value, index) => {

            const block = document.createElement("div");

            block.className = "stack-block";
            block.textContent = value;

            if (index === stack.length - 1) {
                block.classList.add("top-element");
            }

            stackContainer.appendChild(block);

        });

        updateStackInfo();

    }

    // PUSH operation
    async function push(value) {

        if (stack.length >= CAPACITY) {

            explain(
                "STACK OVERFLOW",
                "PUSH is not possible because the stack is already full. Its capacity is 4 elements."
            );

            await robot.warning(
                "Stack is full! I cannot insert another block."
            );

            return false;
        }

        explain(
            "PUSH " + value,
            "Robot is collecting element " + value + " and placing it on top of the stack."
        );

        robot.collectBlock(value);

        const placedValue = await robot.placeBlock();

        if (placedValue === undefined) return false;

        stack.push(placedValue);

        renderStack();

        await wait(500);

        return true;
    }

    // PEEK operation
    async function peek() {

        if (stack.length === 0) {

            explain(
                "STACK UNDERFLOW",
                "PEEK is not possible because the stack is empty. There is no TOP element to view."
            );

            await robot.warning("The stack is empty!");

            return false;
        }

        const value = stack[stack.length - 1];

        explain(
            "PEEK",
            "Robot is scanning the TOP element. Its value is " + value + ". The element remains in the stack."
        );

        await robot.scanTop(value);

        await wait(400);

        return true;
    }

    // POP operation
    async function pop() {

        if (stack.length === 0) {

            explain(
                "STACK UNDERFLOW",
                "POP is not possible because the stack is empty. There is no element available for removal."
            );

            await robot.warning(
                "Nothing to remove! The stack is empty."
            );

            return false;
        }

        const value = stack[stack.length - 1];

        explain(
            "POP " + value,
            "Robot is picking up the TOP element " + value + " and removing it from the stack."
        );

        const topBlock = stackContainer.lastElementChild;

        if (!topBlock) return false;

        await robot.pickTopBlock(topBlock);

        stack.pop();

        renderStack();

        explain(
            "POP " + value,
            "Element " + value + " is removed."
        );

        await robot.carryAway();

        await robot.dissolveCarriedBlock();

        await wait(400);

        return true;
    }

    // Automatic demonstration
   
async function runSimulation() {

    if (isRunning) return;

    isRunning = true;
    replayButton.disabled = true;

    try {

        // Reset everything
        stack = [];
        renderStack();

        await robot.reset();

        explain(
            "GET READY",
            "The robot is ready to demonstrate PUSH, PEEK, POP, OVERFLOW and UNDERFLOW."
        );

        await wait(2000);

        // PUSH 10, 20, 30, 40
        for (const value of VALUES) {

            await push(value);

            await wait(1500);

        }

        // Overflow demonstration
        await wait(1200);

        explain(
            "OVERFLOW",
            "The stack already contains 4 elements. Inserting 50 is not possible because the stack is full."
        );

        await robot.warning(
            "Overflow! I cannot add another element."
        );

        await wait(2000);

        // PEEK
        await peek();

        await wait(1800);

        // POP all four elements
        while (stack.length > 0) {

            await pop();

            await wait(1500);

        }

        // Underflow demonstration
        await wait(1200);

        explain(
            "UNDERFLOW",
            "The stack is empty. Another POP is not possible because there is no element to remove."
        );

        await robot.warning(
            "Underflow! There is nothing left to remove."
        );

        await wait(1800);

        explain(
            "SIMULATION COMPLETED",
            "You have learned PUSH, PEEK, POP, OVERFLOW and UNDERFLOW using the LIFO principle."
        );

        await robot.celebrate(
            "Excellent! You completed the stack simulation."
        );

    } catch (error) {

        console.error("Simulation error:", error);

        explain(
            "SIMULATION ERROR",
            "Something went wrong. Check the browser console for details."
        );

    } finally {

        isRunning = false;
        replayButton.disabled = false;

    }

}

// Replay button
replayButton.addEventListener("click", runSimulation);

// Initial setup
renderStack();

// Automatically start after page loads
setTimeout(runSimulation, 1000);


}
);
