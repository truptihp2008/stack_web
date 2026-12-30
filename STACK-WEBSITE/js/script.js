
document.addEventListener("DOMContentLoaded", function () {

    // ==========================================
    // LEARN PAGE - INTERACTIVE STACK SIMULATION
    // ==========================================

    const simulationStack = document.getElementById("simulationStack");
    const simulationStatus = document.getElementById("simulationStatus");
    const simulationTop = document.getElementById("simulationTop");
    const lifoExplanation = document.getElementById("lifoExplanation");

    const startButton = document.getElementById("startSimulation");
    const resetButton = document.getElementById("resetSimulation");

    let simulationRunning = false;

    function wait(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }

    function updateTop() {
        if (!simulationStack || !simulationTop) return;

        const blocks = simulationStack.children;

        Array.from(blocks).forEach(block => {
            block.classList.remove("top-element");
        });

        const topBlock = simulationStack.lastElementChild;

        if (topBlock) {
            topBlock.classList.add("top-element");
            simulationTop.textContent = "TOP ↓ " + topBlock.textContent;
        } else {
            simulationTop.textContent = "STACK EMPTY";
        }
    }

    function addElement(value) {
        if (!simulationStack) return;

        const block = document.createElement("div");
        block.className = "simulation-block";
        block.textContent = value;

        simulationStack.appendChild(block);
        updateTop();
    }

    async function startStackSimulation() {
        if (simulationRunning) return;

        simulationRunning = true;
        startButton.disabled = true;

        simulationStack.innerHTML = "";
        lifoExplanation.textContent =
            "Watch the elements enter one by one.";

        simulationStatus.textContent =
            "PUSH: First element 10 enters the stack.";
        addElement("10");
        await wait(1200);

        simulationStatus.textContent =
            "PUSH: Second element 20 enters above 10.";
        addElement("20");
        await wait(1200);

        simulationStatus.textContent =
            "PUSH: Third element 30 enters above 20.";
        addElement("30");
        await wait(1500);

        simulationStatus.textContent =
            "All three elements have entered!";

        lifoExplanation.textContent =
            "10 entered first, 20 entered second, and 30 entered last. Now watch which element leaves first!";

        await wait(2000);

        simulationStatus.textContent =
            "POP: 30 leaves first because it entered last!";
        simulationStack.lastElementChild.remove();
        updateTop();
        await wait(1500);

        simulationStatus.textContent = "POP: 20 leaves second.";
        simulationStack.lastElementChild.remove();
        updateTop();
        await wait(1500);

        simulationStatus.textContent =
            "POP: 10 leaves last because it entered first.";
        simulationStack.lastElementChild.remove();
        updateTop();
        await wait(1500);

        simulationStatus.textContent =
            "Simulation complete! Stack is empty.";

        lifoExplanation.textContent =
            "10 → 20 → 30 entered. 30 → 20 → 10 left. This is LIFO: Last In, First Out.";

        simulationRunning = false;
        startButton.disabled = false;
    }

    function resetStackSimulation() {
        if (simulationRunning) return;

        simulationStack.innerHTML = "";

        simulationStatus.textContent =
            "Simulation reset. Click Start Simulation to begin!";

        lifoExplanation.textContent =
            "The last element inserted will be the first element removed.";

        updateTop();
    }

    // Run Learn simulation only when its elements exist.
    if (
        simulationStack &&
        simulationStatus &&
        simulationTop &&
        lifoExplanation &&
        startButton &&
        resetButton
    ) {
        startButton.addEventListener("click", startStackSimulation);
        resetButton.addEventListener("click", resetStackSimulation);
        updateTop();
    }


    // ==========================================
    // SHARED SIDEBAR / HAMBURGER MENU
    // ==========================================

    
    // ==========================================
    // SHARED SIDEBAR / HAMBURGER MENU
    // ==========================================

    const menuToggle = document.getElementById("menuToggle");
    const sidebar = document.getElementById("sidebar");
    const overlay = document.getElementById("sidebarOverlay");

    if (menuToggle && sidebar && overlay) {

        function openMenu() {
            sidebar.classList.add("sidebar-open");
            overlay.classList.add("overlay-visible");
            menuToggle.classList.add("active");
            menuToggle.setAttribute("aria-expanded", "true");
        }

        function closeMenu() {
            sidebar.classList.remove("sidebar-open");
            overlay.classList.remove("overlay-visible");
            menuToggle.classList.remove("active");
            menuToggle.setAttribute("aria-expanded", "false");
        }

        menuToggle.addEventListener("click", function () {
            if (sidebar.classList.contains("sidebar-open")) {
                closeMenu();
            } else {
                openMenu();
            }
        });

        overlay.addEventListener("click", closeMenu);

        document.querySelectorAll(".sidebar-nav a, .sidebar-button")
            .forEach(function (link) {
                link.addEventListener("click", closeMenu);
            });

        document.addEventListener("keydown", function (event) {
            if (event.key === "Escape") {
                closeMenu();
            }
        });
    }


    // ==========================================
    // AUTOMATIC ACTIVE SIDEBAR LINK
    // ==========================================

    const currentPage = window.location.pathname.split("/").pop();
    const currentHash = window.location.hash;

    document.querySelectorAll(".sidebar-nav a").forEach(function (link) {

        link.classList.remove("active");

        const linkURL = new URL(link.href, window.location.href);
        const linkPage = linkURL.pathname.split("/").pop();

        if (
            linkPage === currentPage &&
            linkURL.hash === currentHash
        ) {
            link.classList.add("active");
        }

    });

});
