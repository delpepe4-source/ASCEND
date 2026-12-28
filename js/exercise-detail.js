
/* =====================================
   ASCEND: EXERCISE DETAIL MODULE
===================================== */

const ExerciseDetailModule = (() => {

    let viewElement = null;
    let onBack = null;
    let loadToken = 0;
    let interval = null;

    let mode = "ready";
    let currentSet = 1;
    let elapsed = 0;
    let remaining = 0;
    let unit = "kg";

    const values = {
        weight: 20,
        reps: 12,
        time: 45,
        rest: 60,
        sets: 3
    };

    const circumference = 2 * Math.PI * 90;

    /* =====================================
       INITIALIZATION
    ====================================== */

    function init(parent, backHandler) {

        if (viewElement) return;

        if (!parent) {
            console.error("ASCEND: Exercise detail parent not found.");
            return;
        }

        onBack = backHandler;

        viewElement = document.createElement("section");
        viewElement.id = "motionExerciseDetailView";
        viewElement.className =
            "page motion-page motion-workouts-page exercise-detail-page";
        viewElement.hidden = true;

        parent.appendChild(viewElement);

        viewElement.addEventListener("click", handleClick);
        viewElement.addEventListener("error", handleImageError, true);

    }

    /* =====================================
       OPEN EXERCISE
    ====================================== */

    async function open(exerciseId) {

        if (!viewElement || !exerciseId) return;

        const token = ++loadToken;

        stopTimer();
        resetWorkout();

        viewElement.hidden = false;

        viewElement.innerHTML = `
            <div class="detail-loading">
                <p>Loading exercise...</p>
            </div>
        `;

        try {

            await ExerciseLibrary.load();

            if (token !== loadToken) return;

            const exercise = ExerciseLibrary.getById(exerciseId);

            if (!exercise) {
                renderError("We couldn't find this exercise.");
                return;
            }

            renderExercise(exercise);

        } catch (error) {

            console.error(
                "ASCEND: Unable to load exercise details.",
                error
            );

            if (token === loadToken) {
                renderError(
                    "We couldn't load this exercise. Please try again."
                );
            }

        }

    }

    /* =====================================
       CLOSE EXERCISE
    ====================================== */

    function close() {

        loadToken++;
        stopTimer();

        if (viewElement) {
            viewElement.hidden = true;
            viewElement.innerHTML = "";
        }

        if (typeof onBack === "function") {
            onBack();
        }

    }

    /* =====================================
       EXERCISE RENDERING
    ====================================== */

    function renderExercise(exercise) {

        const instruction =
            ExerciseLibrary.getInstruction(exercise.id) || {};

        const execution = instruction.execution || [];
        const startingPosition = instruction.startingPosition || [];
        const breathing = instruction.breathing || [];
        const safetyTips = instruction.safetyTips || [];

        const frames = ExerciseLibrary.getFrames(exercise);

        /*
         * One frame: display one image.
         * Two frames: display both.
         * Three or more: display first and last.
         */

        let selectedFrames = frames;

        if (frames.length > 2) {
            selectedFrames = [
                frames[0],
                frames[frames.length - 1]
            ];
        }

        const imageCards = selectedFrames
            .map(frame => {

                const imageUrl =
                    ExerciseLibrary.getImageUrl(exercise, frame);

                if (!imageUrl) return "";

                return `
                    <div class="illustration">
                        <img
                            src="${escapeHTML(imageUrl)}"
                            alt="${escapeHTML(exercise.name)}"
                            loading="eager"
                        >
                    </div>
                `;

            })
            .filter(Boolean);

        const hasSingleImage = imageCards.length === 1;

        const illustrations = imageCards.length
            ? `
                <section class="illustrations ${hasSingleImage ? "single" : ""}">
                    ${imageCards.join("")}
                </section>
            `
            : `
                <section class="illustrations single">
                    <div class="illustration">
                        <div class="image-placeholder">
                            Illustration unavailable
                        </div>
                    </div>
                </section>
            `;

        viewElement.innerHTML = `

            <!-- HEADER -->

            <header class="header">

                <button
                    class="detail-back-button"
                    type="button"
                    data-detail-action="back"
                    aria-label="Back to exercises"
                >‹</button>

                <div class="logo">
                    ASC<span>Ξ</span>ND
                </div>

                <div class="header-label">MOTION</div>

            </header>

            <div class="eyebrow">EXERCISE</div>

            <h1>${escapeHTML(exercise.name || "Untitled Exercise")}</h1>

            <!-- EXERCISE ILLUSTRATIONS -->

            ${illustrations}

            <!-- HOW TO PERFORM -->

            <section class="accordion">

                <button
                    class="accordion-button"
                    type="button"
                    aria-expanded="true"
                >
                    <span>How to Perform</span>
                    <span class="arrow">⌄</span>
                </button>

                <div class="accordion-content open">
                    <div class="accordion-inner">
                        <div class="instructions" id="executionInstructions">
                            ${renderInstructionList(
                                execution,
                                "Execution instructions are not available yet."
                            )}
                        </div>
                    </div>
                </div>

            </section>

            <!-- STARTING POSITION -->

            <section class="accordion">

                <button
                    class="accordion-button"
                    type="button"
                    aria-expanded="false"
                >
                    <span>Starting Position</span>
                    <span class="arrow">⌄</span>
                </button>

                <div class="accordion-content">
                    <div class="accordion-inner">
                        <div class="instructions">
                            ${renderInstructionList(
                                startingPosition,
                                "Starting position instructions are not available yet."
                            )}
                        </div>
                    </div>
                </div>

            </section>

            <!-- BREATHING & SAFETY -->

            <section class="accordion">

                <button
                    class="accordion-button"
                    type="button"
                    aria-expanded="false"
                >
                    <span>Breathing & Safety</span>
                    <span class="arrow">⌄</span>
                </button>

                <div class="accordion-content">
                    <div class="accordion-inner">
                        <div class="instructions">
                            ${renderInstructionList(
                                [...breathing, ...safetyTips],
                                "Breathing and safety instructions are not available yet."
                            )}
                        </div>
                    </div>
                </div>

            </section>

            <!-- TIMER ABOVE SETTINGS -->

            <section class="timer-section">

                <div class="set-progress" id="setProgress">
                    SET 1 OF 3
                </div>

                <div class="timer-status" id="timerStatus">
                    READY WHEN YOU ARE
                </div>

                <button
                    class="timer-button"
                    id="timerButton"
                    type="button"
                    data-detail-action="timer"
                >

                    <svg class="timer-ring" viewBox="0 0 200 200">
                        <circle
                            class="ring-track"
                            cx="100"
                            cy="100"
                            r="90"
                        />

                        <circle
                            class="ring-progress"
                            id="ringProgress"
                            cx="100"
                            cy="100"
                            r="90"
                        />
                    </svg>

                    <span class="timer-content">
                        <span class="timer-number" id="timerNumber">
                            00:00
                        </span>

                        <span class="timer-action" id="timerAction">
                            START
                        </span>
                    </span>

                </button>

                <div class="timer-note" id="timerNote">
                    Complete your set when you're ready.
                </div>

            </section>

            <!-- WORKOUT SETTINGS -->

            <div class="section-heading">WORKOUT SETTINGS</div>

            <section class="settings">

                <div class="setting">

                    <div class="setting-label">WEIGHT</div>

                    <div class="setting-value">

                        <strong>
                            <span id="weightValue">20</span>
                        </strong>

                        <div class="unit-toggle">

                            <button
                                class="active"
                                type="button"
                                data-unit="kg"
                            >KG</button>

                            <button
                                type="button"
                                data-unit="lbs"
                            >LBS</button>

                        </div>

                    </div>

                </div>

                <div class="setting">

                    <div class="setting-label">TARGET REPS</div>

                    <div class="setting-value">
                        <div class="stepper">

                            <button
                                type="button"
                                data-setting="reps"
                                data-step="-1"
                                aria-label="Decrease target reps"
                            >−</button>

                            <strong id="repsValue">12</strong>

                            <button
                                type="button"
                                data-setting="reps"
                                data-step="1"
                                aria-label="Increase target reps"
                            >+</button>

                        </div>
                    </div>

                </div>

                <div class="setting">

                    <div class="setting-label">TARGET TIME</div>

                    <div class="setting-value">
                        <div class="stepper">

                            <button
                                type="button"
                                data-setting="time"
                                data-step="-5"
                                aria-label="Decrease target time"
                            >−</button>

                            <strong>
                                <span id="timeValue">45</span>s
                            </strong>

                            <button
                                type="button"
                                data-setting="time"
                                data-step="5"
                                aria-label="Increase target time"
                            >+</button>

                        </div>
                    </div>

                </div>

                <div class="setting">

                    <div class="setting-label">REST TIME</div>

                    <div class="setting-value">
                        <div class="stepper">

                            <button
                                type="button"
                                data-setting="rest"
                                data-step="-5"
                                aria-label="Decrease rest time"
                            >−</button>

                            <strong>
                                <span id="restValue">60</span>s
                            </strong>

                            <button
                                type="button"
                                data-setting="rest"
                                data-step="5"
                                aria-label="Increase rest time"
                            >+</button>

                        </div>
                    </div>

                </div>

                <div class="setting">

                    <div class="setting-label">TOTAL SETS</div>

                    <div class="setting-value">
                        <div class="stepper">

                            <button
                                type="button"
                                data-setting="sets"
                                data-step="-1"
                                aria-label="Decrease total sets"
                            >−</button>

                            <strong id="setsValue">3</strong>

                            <button
                                type="button"
                                data-setting="sets"
                                data-step="1"
                                aria-label="Increase total sets"
                            >+</button>

                        </div>
                    </div>

                </div>

            </section>

            <!-- FOOTER -->

            <footer class="footer">
                <div class="footer-logo">
                    ASC<span>Ξ</span>ND
                </div>

                <p>Keep moving. Keep becoming.</p>
            </footer>

        `;

        initializeTimerDisplay();

    }

    /* =====================================
       INSTRUCTION RENDERING
    ====================================== */

    function renderInstructionList(items, emptyMessage) {

        if (!Array.isArray(items) || !items.length) {
            return `<p class="instruction-empty">${escapeHTML(emptyMessage)}</p>`;
        }

        return `
            <ol>
                ${items.map(item => {

                    const cleanText = String(item)
                        .replace(/^\s*\d+\.\s*/, "");

                    return `<li>${escapeHTML(cleanText)}</li>`;

                }).join("")}
            </ol>
        `;

    }

    /* =====================================
       DETAIL CLICK HANDLER
    ====================================== */

    function handleClick(event) {

        const backButton = event.target.closest(
            '[data-detail-action="back"]'
        );

        if (backButton) {
            close();
            return;
        }

        const accordionButton = event.target.closest(
            ".accordion-button"
        );

        if (accordionButton && viewElement.contains(accordionButton)) {

            const content = accordionButton.nextElementSibling;

            const isOpen =
                accordionButton.getAttribute("aria-expanded") === "true";

            accordionButton.setAttribute(
                "aria-expanded",
                String(!isOpen)
            );

            content.classList.toggle("open", !isOpen);

            return;
        }

        const timerButton = event.target.closest(
            '[data-detail-action="timer"]'
        );

        if (timerButton) {
            handleTimerButton();
            return;
        }

        const unitButton = event.target.closest("[data-unit]");

        if (unitButton) {
            setUnit(unitButton.dataset.unit);
            return;
        }

        const settingButton = event.target.closest("[data-setting]");

        if (settingButton) {

            changeValue(
                settingButton.dataset.setting,
                Number(settingButton.dataset.step)
            );

        }

    }

    /* =====================================
       IMAGE FALLBACK
    ====================================== */

    function handleImageError(event) {

        if (!event.target.matches(".illustration img")) return;

        const card = event.target.closest(".illustration");

        if (card) {
            card.remove();
        }

        const section = viewElement.querySelector(".illustrations");

        if (!section) return;

        const remainingCards =
            section.querySelectorAll(".illustration");

        if (!remainingCards.length) {
            section.remove();
        } else if (remainingCards.length === 1) {
            section.classList.add("single");
        }

    }

    /* =====================================
       WORKOUT STATE
    ====================================== */

    function resetWorkout() {

        values.weight = 20;
        values.reps = 12;
        values.time = 45;
        values.rest = 60;
        values.sets = 3;

        currentSet = 1;
        elapsed = 0;
        remaining = 0;
        mode = "ready";
        unit = "kg";

    }

    function stopTimer() {
        clearInterval(interval);
        interval = null;
    }

    function formatTime(seconds) {

        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;

        return String(mins).padStart(2, "0") + ":" +
            String(secs).padStart(2, "0");

    }

    function updateSetProgress() {

        const element = viewElement.querySelector("#setProgress");

        if (!element) return;

        element.textContent =
            `SET ${currentSet} OF ${values.sets}`;

    }

    /* =====================================
       TIMER DISPLAY
    ====================================== */

    function initializeTimerDisplay() {

        const ring = viewElement.querySelector("#ringProgress");

        if (ring) {
            ring.style.strokeDasharray = circumference;
            ring.style.strokeDashoffset = circumference;
        }

        updateSetProgress();
        updateButton();

    }

    function setRing(progress) {

        const ring = viewElement.querySelector("#ringProgress");

        if (!ring) return;

        const safeProgress = Math.max(0, Math.min(1, progress));

        ring.style.strokeDashoffset =
            circumference * (1 - safeProgress);

    }

    function updateButton() {

        const button = viewElement.querySelector("#timerButton");
        const number = viewElement.querySelector("#timerNumber");
        const action = viewElement.querySelector("#timerAction");
        const status = viewElement.querySelector("#timerStatus");
        const note = viewElement.querySelector("#timerNote");

        if (!button || !number || !action || !status || !note) return;

        button.classList.toggle("circle", mode !== "ready");

        if (mode === "ready") {

            action.textContent = "START";
            number.textContent = "00:00";
            status.textContent = "READY WHEN YOU ARE";
            note.textContent = "Complete your set when you're ready.";
            button.disabled = false;

        }

        if (mode === "workout") {

            action.textContent = "FINISH";
            number.textContent = formatTime(elapsed);
            status.textContent = "WORKOUT IN PROGRESS";
            note.textContent =
                "Tap the circle when your set is complete.";
            button.disabled = false;

        }

        if (mode === "rest") {

            action.textContent = "SKIP";
            number.textContent = formatTime(remaining);
            status.textContent = "REST";
            note.textContent =
                "Recover before your next set. Tap the circle to skip rest.";
            button.disabled = false;

        }

        if (mode === "complete") {

            action.textContent = "DONE";
            number.textContent = "✓";
            status.textContent = "WORKOUT COMPLETE";
            note.textContent =
                "Excellent work. You completed every set.";
            button.disabled = true;

        }

    }

    /* =====================================
       TIMER BUTTON FLOW
    ====================================== */

    function handleTimerButton() {

        if (mode === "ready") {
            startWorkout();
        } else if (mode === "workout") {
            finishWorkout();
        } else if (mode === "rest") {
            skipRest();
        }

    }

    /* =====================================
       START SET
    ====================================== */

    function startWorkout() {

        stopTimer();

        mode = "workout";
        elapsed = 0;

        setRing(0);
        updateButton();

        interval = setInterval(() => {

            elapsed++;

            const progress = Math.min(
                elapsed / values.time,
                1
            );

            setRing(progress);

            const number = viewElement.querySelector("#timerNumber");

            if (number) {
                number.textContent = formatTime(elapsed);
            }

            if (elapsed >= values.time) {
                finishWorkout();
            }

        }, 1000);

    }

    /* =====================================
       FINISH SET
    ====================================== */

    function finishWorkout() {

        if (mode !== "workout") return;

        stopTimer();

        const currentProgress = Math.min(
            elapsed / values.time,
            1
        );

        setRing(currentProgress);

        if (currentSet >= values.sets) {

            mode = "complete";
            updateButton();

            return;

        }

        startRest(currentProgress);

    }

    /* =====================================
       AUTOMATIC REST
    ====================================== */

    function startRest(startProgress) {

        stopTimer();

        mode = "rest";
        remaining = values.rest;

        setRing(startProgress);
        updateButton();

        const initialRemaining = values.rest;

        interval = setInterval(() => {

            remaining--;

            const restProgress =
                remaining / initialRemaining;

            setRing(startProgress * restProgress);

            const number = viewElement.querySelector("#timerNumber");

            if (number) {
                number.textContent = formatTime(remaining);
            }

            if (remaining <= 0) {

                stopTimer();
                prepareNextSet();

            }

        }, 1000);

    }

    /* =====================================
       SKIP REST
    ====================================== */

    function skipRest() {

        if (mode !== "rest") return;

        stopTimer();
        prepareNextSet();

    }

    /* =====================================
       NEXT SET
    ====================================== */

    function prepareNextSet() {

        stopTimer();

        currentSet++;
        elapsed = 0;
        remaining = 0;
        mode = "ready";

        setRing(0);
        updateSetProgress();
        updateButton();

    }

    /* =====================================
       SETTINGS
    ====================================== */

    function changeValue(type, amount) {

        if (mode !== "ready" || currentSet !== 1) return;

        const limits = {
            reps: [1, 100],
            time: [5, 600],
            rest: [5, 600],
            sets: [1, 20]
        };

        if (!limits[type]) return;

        values[type] = Math.min(
            limits[type][1],
            Math.max(
                limits[type][0],
                values[type] + amount
            )
        );

        const element = viewElement.querySelector(
            "#" + type + "Value"
        );

        if (element) {
            element.textContent = values[type];
        }

        updateSetProgress();

    }

    function setUnit(nextUnit) {

        if (nextUnit !== "kg" && nextUnit !== "lbs") return;

        unit = nextUnit;

        viewElement.querySelectorAll("[data-unit]")
            .forEach(button => {
                button.classList.toggle(
                    "active",
                    button.dataset.unit === unit
                );
            });

    }

    /* =====================================
       ERROR STATE
    ====================================== */

    function renderError(message) {

        viewElement.innerHTML = `
            <header class="header">

                <button
                    class="detail-back-button"
                    type="button"
                    data-detail-action="back"
                    aria-label="Back to exercises"
                >‹</button>

                <div class="logo">
                    ASC<span>Ξ</span>ND
                </div>

                <div class="header-label">MOTION</div>

            </header>

            <div class="detail-error">
                ${escapeHTML(message)}
            </div>
        `;

    }

    /* =====================================
       HTML SAFETY
    ====================================== */

    function escapeHTML(value) {

        return String(value).replace(/[&<>"']/g, character => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        })[character]);

    }

    return {
        init,
        open,
        close
    };

})();

window.ExerciseDetailModule = ExerciseDetailModule;
