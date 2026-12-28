/* =====================================
   ASCEND: MOTION MODULE
===================================== */

const MotionModule = (() => {

    let isInitialized = false;
    let motionScreen = null;
    let workoutsView = null;

    const categories = [
        {
            id: "fullBody",
            name: "Full Body",
            description: "Train your entire body."
        },
        {
            id: "upperBody",
            name: "Upper Body",
            description: "Build strength through your upper body."
        },
        {
            id: "lowerBody",
            name: "Lower Body",
            description: "Strengthen your legs and glutes."
        },
        {
            id: "core",
            name: "Core",
            description: "Build stability and core strength."
        },
        {
            id: "flexibility",
            name: "Flexibility",
            description: "Improve mobility and flexibility."
        },
        {
            id: "conditioning",
            name: "Conditioning",
            description: "Build endurance and stamina."
        },
        {
            id: "warmUps",
            name: "Warm-up / Activation",
            description: "Prepare your body for movement."
        }
    ];

    /* =====================================
       MOTION: INITIALIZATION
    ====================================== */

    function init() {

        if (isInitialized) return;

        motionScreen = document.getElementById("motionScreen");

        if (!motionScreen) {
            console.error("ASCEND: Motion screen element not found.");
            return;
        }

        initializeMotion();

        isInitialized = true;

    }

    /* =====================================
       MOTION: INITIALIZE CONTENT
    ====================================== */

    function initializeMotion() {

        workoutsView = document.createElement("section");
        workoutsView.className = "page motion-page motion-workouts-page";
        workoutsView.id = "motionWorkoutsView";
        workoutsView.hidden = true;

        motionScreen.appendChild(workoutsView);

        motionScreen.addEventListener("click", handleMotionAction);

    }

    /* =====================================
       MOTION: ACTION HANDLER
    ====================================== */

    function handleMotionAction(event) {

        const actionElement = event.target.closest("[data-motion-action]");

        if (!actionElement || !motionScreen.contains(actionElement)) {
            return;
        }

        const action = actionElement.dataset.motionAction;

        if (action === "open-workouts") {
            openWorkouts();
        }

        if (action === "back-to-motion") {
            showMotionDashboard();
        }

        if (action === "open-category") {
            openCategory(actionElement.dataset.categoryId);
        }

    }

    /* =====================================
       MOTION: VIEW NAVIGATION
    ====================================== */

    function openWorkouts() {

        const dashboard = motionScreen.querySelector(".motion-page");

        if (dashboard) {
            dashboard.hidden = true;
        }

        workoutsView.hidden = false;

        renderWorkoutsHome();

    }

    function showMotionDashboard() {

        workoutsView.hidden = true;

        const dashboard = motionScreen.querySelector(".motion-page");

        if (dashboard) {
            dashboard.hidden = false;
        }

    }

    /* =====================================
       MOTION: WORKOUTS LANDING SCREEN
    ====================================== */

    
function renderWorkoutsHome() {

    const categoryImages = {
        upperBody:
            "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=800&q=85",

        lowerBody:
            "https://www.anvilfitness.de/cdn/shop/files/Download_8.png?v=1773346270&width=1500",

        core:
            "https://images.unsplash.com/photo-1566241142559-40e1dab266c6?w=400&q=85",

        flexibility:
            "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400&q=85",

        conditioning:
            "https://images.unsplash.com/photo-1538805060514-97d9cc17730c?w=400&q=85",

        warmUps:
            "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=400&q=85"
    };

    const featuredCategory = categories.find(
        category => category.id === "fullBody"
    );

    const otherCategories = categories.filter(
        category => category.id !== "fullBody"
    );

    workoutsView.innerHTML = `

        <header class="motion-workouts-header">

            <button
                class="motion-back-button motion-workouts-back"
                type="button"
                data-motion-action="back-to-motion"
                aria-label="Back to Motion"
            >
                ← <span>Back to Motion</span>
            </button>

            <div class="motion-workouts-eyebrow">
                ASCEND / MOTION
            </div>

            <h1>Find your movement.</h1>

            <p class="motion-workouts-subtitle">
                Explore different ways to build strength and move better.
            </p>

        </header>

        <label class="motion-workouts-search">

            <span class="motion-search-icon" aria-hidden="true">⌕</span>

            <input
                type="search"
                id="motionCategorySearch"
                placeholder="Search movements..."
                aria-label="Search workout categories"
                autocomplete="off"
            >

        </label>

        <section class="motion-category-section">

            <div class="motion-section-heading">
                EXPLORE CATEGORIES
            </div>

            <button
                class="motion-category-card motion-featured-card"
                type="button"
                data-motion-action="open-category"
                data-category-id="${featuredCategory.id}"
            >

                <img
                    class="motion-featured-image"
                    src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=900&q=85"
                    alt="Athlete training in the gym"
                    loading="eager"
                >

                <span class="motion-featured-content">

                    <span class="motion-card-kicker">
                        01 / TRAINING
                    </span>

                    <span class="motion-category-name">
                        ${featuredCategory.name}
                    </span>
function renderWorkoutsHome() {

    const categoryImages = {
        upperBody:
            "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=800&q=85",
        lowerBody:
            "https://www.anvilfitness.de/cdn/shop/files/Download_8.png?v=1773346270&width=1500",
        core:
            "https://images.unsplash.com/photo-1566241142559-40e1dab266c6?w=400&q=85",
        flexibility:
            "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400&q=85",
        conditioning:
            "https://images.unsplash.com/photo-1538805060514-97d9cc17730c?w=400&q=85",
        warmUps:
            "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=400&q=85"
    };

    const featuredCategory = categories.find(
        category => category.id === "fullBody"
    );

    const otherCategories = categories.filter(
        category => category.id !== "fullBody"
    );

    workoutsView.innerHTML = `
        <header class="motion-workouts-header">

            <button
                class="motion-back-button motion-workouts-back"
                type="button"
                data-motion-action="back-to-motion"
                aria-label="Back to Motion"
            >‹</button>

            <div class="motion-workouts-eyebrow">
                ASCEND / MOTION
            </div>

            <h1>Find your movement.</h1>

            <p class="motion-workouts-subtitle">
                Explore different ways to build strength and move better.
            </p>

        </header>

        <button
            class="motion-workouts-search"
            type="button"
            data-motion-action="open-exercise-browser"
            aria-label="Search the exercise library"
        >
            <span class="motion-search-icon" aria-hidden="true">⌕</span>
            <span class="motion-search-placeholder">
                Search exercises...
            </span>
        </button>

        <section class="motion-category-section">

            <div class="motion-section-heading">
                EXPLORE CATEGORIES
            </div>

            <button
                class="motion-category-card motion-featured-card"
                type="button"
                data-motion-action="open-category"
                data-category-id="${featuredCategory.id}"
            >
                <img
                    class="motion-featured-image"
                    src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=900&q=85"
                    alt="Athlete training in the gym"
                    loading="eager"
                >

                <span class="motion-featured-content">
                    <span class="motion-card-kicker">01 / TRAINING</span>
                    <span class="motion-category-name">
                        ${featuredCategory.name}
                    </span>
                    <span class="motion-category-description">
                        Build strength from head to toe.
                    </span>
                    <span class="motion-card-arrow">↗</span>
                </span>
            </button>

            <div class="motion-category-grid">
                ${otherCategories.map(category => `
                    <button
                        class="motion-category-card motion-category-tile"
                        type="button"
                        data-motion-action="open-category"
                        data-category-id="${category.id}"
                    >
                        <span class="motion-category-image">
                            <img
                                src="${categoryImages[category.id]}"
                                alt="${category.name} workout"
                                loading="lazy"
                            >
                        </span>

                        <span class="motion-category-content">
                            <span class="motion-category-name">
                                ${category.name}
                            </span>
                            <span class="motion-category-description">
                                ${category.description}
                            </span>
                        </span>

                        <span class="motion-card-arrow">↗</span>
                    </button>
                `).join("")}
            </div>

        </section>

        <footer class="motion-workouts-footer">
            ASCΞND
        </footer>
    `;
}


/* =====================================
   MOTION: EXERCISE LIBRARY BROWSER
===================================== */

async function renderExerciseBrowser(initialQuery = "") {

    workoutsView.innerHTML = `
        <header class="motion-workouts-header">

            <button
                class="motion-back-button"
                type="button"
                data-motion-action="open-workouts"
                aria-label="Back to Workouts"
            >‹</button>

            <div class="motion-workouts-eyebrow">
                ASCEND / EXERCISE LIBRARY
            </div>

            <h1>Find your movement.</h1>

            <p class="motion-workouts-subtitle">
                Search the exercise library and discover your next movement.
            </p>

        </header>

        <div class="motion-browser-search">
            <span class="motion-search-icon" aria-hidden="true">⌕</span>
            <input
                id="motionExerciseSearch"
                type="search"
                placeholder="Search exercises..."
                aria-label="Search exercises"
                autocomplete="off"
                value="${escapeHTML(initialQuery)}"
            >
        </div>

        <div class="motion-browser-filters">

            <label class="motion-browser-filter">
                <span>Muscle</span>
                <select id="motionFilterMuscle">
                    <option value="">All muscles</option>
                </select>
            </label>

            <label class="motion-browser-filter">
                <span>Equipment</span>
                <select id="motionFilterEquipment">
                    <option value="">All equipment</option>
                </select>
            </label>

            <label class="motion-browser-filter">
                <span>Difficulty</span>
                <select id="motionFilterDifficulty">
                    <option value="">All levels</option>
                </select>
            </label>

            <label class="motion-browser-filter">
                <span>Movement</span>
                <select id="motionFilterMovement">
                    <option value="">All movements</option>
                </select>
            </label>

        </div>

        <div class="motion-browser-results-header">
            <span class="motion-section-heading">EXERCISES</span>
            <span id="motionExerciseCount">Loading...</span>
        </div>

        <div class="motion-exercise-list" id="motionExerciseResults">
            <p class="motion-exercise-empty">Loading exercise library...</p>
        </div>

        <footer class="motion-workouts-footer">
            ASCΞND
        </footer>
    `;

    try {

        await ExerciseLibrary.load();

        const allExercises = ExerciseLibrary.getAll();

        const searchInput = workoutsView.querySelector(
            "#motionExerciseSearch"
        );

        const muscleSelect = workoutsView.querySelector(
            "#motionFilterMuscle"
        );

        const equipmentSelect = workoutsView.querySelector(
            "#motionFilterEquipment"
        );

        const difficultySelect = workoutsView.querySelector(
            "#motionFilterDifficulty"
        );

        const movementSelect = workoutsView.querySelector(
            "#motionFilterMovement"
        );

        const resultsElement = workoutsView.querySelector(
            "#motionExerciseResults"
        );

        const countElement = workoutsView.querySelector(
            "#motionExerciseCount"
        );

        function getUniqueValues(values) {

            return [...new Set(
                values
                    .filter(value => value !== null && value !== undefined)
                    .map(value => String(value).trim())
                    .filter(Boolean)
            )].sort((a, b) => a.localeCompare(b));

        }

        function populateSelect(select, values) {

            const firstOption = select.options[0];

            select.innerHTML = "";
            select.appendChild(firstOption);

            getUniqueValues(values).forEach(value => {

                const option = document.createElement("option");
                option.value = value;
                option.textContent = value;

                select.appendChild(option);

            });

        }

        const muscles = [];
        const equipment = [];
        const difficulties = [];
        const movements = [];

        allExercises.forEach(exercise => {

            const muscleData = exercise.muscles || {};

            [
                ...(muscleData.primary || []),
                ...(muscleData.secondary || []),
                ...(muscleData.alsoTargets || [])
            ].forEach(muscle => muscles.push(muscle));

            (exercise.equipment || []).forEach(item => {
                equipment.push(item);
            });

            if (exercise.level) {
                difficulties.push(exercise.level);
            }

            if (exercise.movementPattern) {
                movements.push(exercise.movementPattern);
            }

        });

        populateSelect(muscleSelect, muscles);
        populateSelect(equipmentSelect, equipment);
        populateSelect(difficultySelect, difficulties);
        populateSelect(movementSelect, movements);

        function renderResults() {

            const query = searchInput.value.trim();
            const selectedMuscle = muscleSelect.value;
            const selectedEquipment = equipmentSelect.value;
            const selectedDifficulty = difficultySelect.value;
            const selectedMovement = movementSelect.value;

            let filtered = ExerciseLibrary.search(query);

            filtered = filtered.filter(exercise => {

                const muscleData = exercise.muscles || {};

                const exerciseMuscles = [
                    ...(muscleData.primary || []),
                    ...(muscleData.secondary || []),
                    ...(muscleData.alsoTargets || [])
                ];

                const matchesMuscle =
                    !selectedMuscle ||
                    exerciseMuscles.includes(selectedMuscle);

                const matchesEquipment =
                    !selectedEquipment ||
                    (exercise.equipment || []).includes(selectedEquipment);

                const matchesDifficulty =
                    !selectedDifficulty ||
                    exercise.level === selectedDifficulty;

                const matchesMovement =
                    !selectedMovement ||
                    exercise.movementPattern === selectedMovement;

                return (
                    matchesMuscle &&
                    matchesEquipment &&
                    matchesDifficulty &&
                    matchesMovement
                );

            });

            countElement.textContent =
                `${filtered.length} exercises`;

            if (!filtered.length) {

                resultsElement.innerHTML = `
                    <p class="motion-exercise-empty">
                        No matching exercises found. Try changing your search or filters.
                    </p>
                `;

                return;

            }

            resultsElement.innerHTML = filtered.map(exercise => {

                const imageUrl = ExerciseLibrary.getImageUrl(exercise);

                const equipmentText = Array.isArray(exercise.equipment)
                    ? exercise.equipment.join(", ")
                    : "";

                return `
                    <article class="motion-exercise-card">

                        ${imageUrl ? `
                            <div class="motion-exercise-thumb">
                                <img
                                    src="${escapeHTML(imageUrl)}"
                                    alt="${escapeHTML(exercise.name || "Exercise")}"
                                    loading="lazy"
                                >
                            </div>
                        ` : ""}

                        <div class="motion-exercise-card-content">
                            <h3>${escapeHTML(exercise.name || "Untitled Exercise")}</h3>

                            <p>
                                ${escapeHTML(exercise.level || "General")}
                                ${equipmentText ? ` · ${escapeHTML(equipmentText)}` : ""}
                            </p>
                        </div>

                    </article>
                `;

            }).join("");

        }

        [
            searchInput,
            muscleSelect,
            equipmentSelect,
            difficultySelect,
            movementSelect
        ].forEach(control => {
            control.addEventListener(
                control === searchInput ? "input" : "change",
                renderResults
            );
        });

        renderResults();
        searchInput.focus();

    } catch (error) {

        console.error("ASCEND: Unable to load exercise browser.", error);

        showWorkoutError(
            "We couldn't load the exercise library. Please try again."
        );

    }

}


    /* =====================================
       MOTION: CATEGORY SEARCH
    ====================================== */

    function handleCategorySearch(event) {

        const query = event.target.value.trim().toLowerCase();

        const cards = workoutsView.querySelectorAll(
            ".motion-category-card"
        );

        let visibleCount = 0;

        cards.forEach(card => {

            const categoryName = card.querySelector(
                ".motion-category-name"
            ).textContent.toLowerCase();

            const categoryDescription = card.querySelector(
                ".motion-category-description"
            ).textContent.toLowerCase();

            const matches =
                categoryName.includes(query) ||
                categoryDescription.includes(query);

            card.hidden = !matches;

            if (matches) {
                visibleCount++;
            }

        });

        const emptyMessage = workoutsView.querySelector(
            "#motionCategoryEmpty"
        );

        emptyMessage.hidden = visibleCount > 0;

    }

    /* =====================================
       MOTION: OPEN EXERCISE CATEGORY
    ====================================== */

    function openCategory(categoryId) {

        if (
    typeof ExerciseLibrary === "undefined" ||
    typeof ExerciseCategoryMap === "undefined"
) {
    showWorkoutError(
        "The exercise library is not available yet. Please try again."
    );
    return;
}

        if (categoryId === "all") {
            renderExerciseList("all", "All Exercises");
            return;
        }

        const category = categories.find(item => item.id === categoryId);

        if (!category) return;

        renderExerciseList(category.id, category.name);

    }

    /* =====================================
       MOTION: EXERCISE LIST
    ====================================== */

    async function renderExerciseList(categoryId, title) {

        workoutsView.innerHTML = `
            <header class="motion-workouts-header">

                <button
                    class="motion-back-button"
                    type="button"
                    data-motion-action="open-workouts"
                >
                    ← Back to Categories
                </button>

                <p class="motion-eyebrow">YOUR TRAINING SPACE</p>

                <h1>${title}</h1>

                <p>Explore movements and find your next exercise.</p>

            </header>

            <div class="motion-exercise-list" id="motionExerciseList">
                <p>Loading exercises...</p>
            </div>
        `;

        try {

            await ExerciseLibrary.load();

            const allExercises = ExerciseLibrary.getAll();

            let exercises = [];

            if (categoryId === "all") {

                exercises = allExercises;

            } else if (categoryId === "warmUps") {

                exercises = ExerciseCategoryMap
                    .getWarmUps()
                    .map(id => ExerciseLibrary.getById(id))
                    .filter(Boolean);

            } else {

                exercises = ExerciseCategoryMap.getByCategory(
                    categoryId,
                    allExercises
                );

            }

            const listElement = workoutsView.querySelector(
                "#motionExerciseList"
            );

            if (!exercises.length) {

                listElement.innerHTML = `
                    <p class="motion-exercise-empty">
                        No exercises are available in this category yet.
                    </p>
                `;

                return;

            }

            listElement.innerHTML = exercises.map(exercise => `
                <article class="motion-exercise-card">

                    <div class="motion-exercise-card-content">
                        <h3>${escapeHTML(exercise.name || "Untitled Exercise")}</h3>

                        ${exercise.level ? `
                            <p>${escapeHTML(exercise.level)}</p>
                        ` : ""}
                    </div>

                </article>
            `).join("");

        } catch (error) {

            console.error("ASCEND: Unable to load exercises.", error);

            showWorkoutError(
                "We couldn't load your exercises. Please try again."
            );

        }

    }

    /* =====================================
       MOTION: ERROR STATE
    ====================================== */

    function showWorkoutError(message) {

        workoutsView.innerHTML = `
            <div class="motion-workout-error">
                <p>${escapeHTML(message)}</p>

                <button
                    type="button"
                    data-motion-action="open-workouts"
                >
                    Try again
                </button>
            </div>
        `;

    }

    /* =====================================
       MOTION: HTML SAFETY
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

    /* =====================================
       MOTION: PUBLIC METHODS
    ====================================== */

    return {
        init
    };

})();
