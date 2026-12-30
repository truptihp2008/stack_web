
/* =========================================
   STACK ROBOT MOVEMENT CONTROLLER
   2D ROBOT - NO THREE.JS
========================================= */

class StackRobot {

    constructor() {
        this.robot = document.getElementById("robot");
        this.robotSection = document.querySelector(".robot-section");
        this.stage = document.querySelector(".simulation-stage");
        this.stackSection = document.querySelector(".stack-section");
        this.stackContainer = document.getElementById("stackContainer");
        this.message = document.getElementById("robotMessage");
        this.galaxy = document.getElementById("galaxyEffect");

        this.carriedBlock = null;
        this.busy = false;

        this.startLeft = 0;

        if (!this.robot || !this.robotSection || !this.stage) {
            console.error("Robot elements are missing from simulator.html");
            return;
        }

        this.setStartingPosition();

        window.addEventListener("resize", () => {
            if (!this.busy && !this.carriedBlock) {
                this.setStartingPosition();
            }
        });
    }

    wait(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }

    speak(text) {
        if (this.message) {
            this.message.textContent = text;
        }
    }

    setStartingPosition() {
        this.startLeft = this.stage.clientWidth * 0.04;
        this.robotSection.style.left = this.startLeft + "px";
    }

    async moveToStack() {
        const target = Math.max(
            this.startLeft,
            this.stackSection.offsetLeft - this.robotSection.offsetWidth + 45
        );

        this.robotSection.style.left = target + "px";
        await this.wait(1100);
    }

    async moveToStart() {
        this.robotSection.style.left = this.startLeft + "px";
        await this.wait(1100);
    }

    // Create a numbered block in the robot's hand
    collectBlock(value) {
        if (this.carriedBlock) {
            this.carriedBlock.remove();
        }

        const block = document.createElement("div");

        block.className = "carried-block";
        block.textContent = value;

        this.robotSection.appendChild(block);
        this.carriedBlock = block;

        this.robot.classList.add("working", "carrying");
    }

    // Move to stack and place the carried block
    
async placeBlock() {
    if (!this.carriedBlock) return;

    await this.moveToStack();

    this.speak("Placing " + this.carriedBlock.textContent + " on top.");

    await this.wait(450);

    const value = Number(this.carriedBlock.textContent);

    this.carriedBlock.remove();
    this.carriedBlock = null;

    this.robot.classList.remove("carrying", "working");

    await this.moveToStart();

    return value;
}


    // Pick up an existing top block during POP
    async pickTopBlock(block) {
        if (!block) return null;

        const value = block.textContent;

        await this.moveToStack();

        this.speak("Picking up the top element " + value + ".");

        await this.wait(400);

        block.remove();

        this.collectBlock(value);

        return Number(value);
    }

    // Carry removed block away
    async carryAway() {
        if (!this.carriedBlock) return;

        await this.moveToStart();
        this.speak("Taking the removed element away.");
        await this.wait(300);
    }

    // Galaxy particle effect
    async dissolveCarriedBlock() {
        if (!this.carriedBlock || !this.galaxy) return;

        const rect = this.carriedBlock.getBoundingClientRect();
        const stageRect = this.stage.getBoundingClientRect();

        const centerX = rect.left - stageRect.left + rect.width / 2;
        const centerY = rect.top - stageRect.top + rect.height / 2;

        this.carriedBlock.remove();
        this.carriedBlock = null;

        this.robot.classList.remove("carrying", "working");

        const colors = [
            "#6F2232",
            "#950740",
            "#C3073F",
            "#FFFFFF"
        ];

        // Create swirling particles
        for (let i = 0; i < 42; i++) {
            const particle = document.createElement("span");

            particle.className = "galaxy-particle";

            const angle = (Math.PI * 2 * i) / 42;
            const distance = 35 + Math.random() * 85;

            particle.style.left = centerX + "px";
            particle.style.top = centerY + "px";
            particle.style.setProperty("--move-x", Math.cos(angle) * distance + "px");
            particle.style.setProperty("--move-y", Math.sin(angle) * distance + "px");
            particle.style.setProperty("--spin", (Math.random() * 540) + "deg");
            particle.style.background =
                colors[i % colors.length];

            this.galaxy.appendChild(particle);

            setTimeout(() => particle.remove(), 1100);
        }

        await this.wait(1100);
    }

    async scanTop(value) {
        await this.moveToStack();

        this.robot.classList.add("scanning");

        this.speak("Scanning the top element: " + value + ".");

        await this.wait(1300);

        this.robot.classList.remove("scanning");

        await this.moveToStart();
    }

    async warning(message) {
        this.robot.classList.add("warning");
        this.speak(message);

        await this.wait(1000);

        this.robot.classList.remove("warning");
    }

    async celebrate(message) {
        this.robot.classList.add("celebrating");
        this.speak(message);

        await this.wait(800);

        this.robot.classList.remove("celebrating");
    }

    async reset() {
        if (this.carriedBlock) {
            this.carriedBlock.remove();
            this.carriedBlock = null;
        }

        this.robot.classList.remove(
            "working",
            "carrying",
            "scanning",
            "warning",
            "celebrating"
        );

        this.setStartingPosition();

        this.speak("Ready! Let's start the stack simulation.");

        await this.wait(500);
    }
}

window.StackRobot = StackRobot;
