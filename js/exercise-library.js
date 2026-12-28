/* ========================================
   ASCEND — EXERCISE LIBRARY
   Hosted exercise data integration
======================================== */

const ExerciseLibrary = (() => {

    const SOURCE =
        "https://raw.githubusercontent.com/hitmanrepo/open-exercise-illustrations/main/";

    const DATA_URL = SOURCE + "exercises.json";

    let exercises = [];
    let isLoaded = false;
    let loadingPromise = null;

    /* =====================================
       LOAD EXERCISE DATA
    ===================================== */

    async function load() {

        if (isLoaded) {
            return getAll();
        }

        if (loadingPromise) {
            return loadingPromise;
        }

        loadingPromise = (async () => {

            try {

                const response = await fetch(DATA_URL, {
                    method: "GET",
                    cache: "default"
                });

                if (!response.ok) {
                    throw new Error(
                        "Exercise library request failed: " +
                        response.status
                    );
                }

                const data = await response.json();

                if (!data || !Array.isArray(data.exercises)) {
                    throw new Error(
                        "Invalid exercise library format."
                    );
                }

                exercises = data.exercises;
                isLoaded = true;

                console.log(
                    "ASCEND: Exercise library loaded.",
                    exercises.length,
                    "exercises."
                );

                return getAll();

            } catch (error) {

                console.error(
                    "ASCEND: Could not load exercise library.",
                    error
                );

                throw error;

            } finally {

                loadingPromise = null;

            }

        })();

        return loadingPromise;
    }

    /* =====================================
       BASIC LOOKUP
    ===================================== */

    function getAll() {
        return exercises.slice();
    }

    function getById(id) {

        if (!id) return null;

        return exercises.find(exercise =>
            exercise.id === id
        ) || null;
    }

    /* =====================================
       SEARCH
    ===================================== */

    function search(query) {

        const term = String(query || "")
            .trim()
            .toLowerCase();

        if (!term) {
            return getAll();
        }

        return exercises.filter(exercise => {

            const name = String(exercise.name || "")
                .toLowerCase();

            const aliases = Array.isArray(exercise.aliases)
                ? exercise.aliases
                : [];

            const nameMatches = name.includes(term);

            const aliasMatches = aliases.some(alias =>
                String(alias).toLowerCase().includes(term)
            );

            return nameMatches || aliasMatches;

        });
    }

    /* =====================================
       MOVEMENT PATTERN
    ===================================== */

    function getByMovementPattern(pattern) {

        return exercises.filter(exercise =>
            exercise.movementPattern === pattern
        );
    }

    /* =====================================
       MUSCLE LOOKUP
    ===================================== */

    function getByMuscle(muscle) {

        if (!muscle) return [];

        return exercises.filter(exercise => {

            const muscles = exercise.muscles || {};

            const primary = muscles.primary || [];
            const secondary = muscles.secondary || [];
            const alsoTargets = muscles.alsoTargets || [];

            return primary.includes(muscle) ||
                   secondary.includes(muscle) ||
                   alsoTargets.includes(muscle);

        });
    }

    /* =====================================
       EQUIPMENT LOOKUP
    ===================================== */

    function getByEquipment(equipment) {

        if (!equipment) return [];

        return exercises.filter(exercise =>
            (exercise.equipment || []).includes(equipment)
        );
    }

    /* =====================================
       CATEGORY LOOKUP
    ===================================== */

    function getByCategory(category, sourceExercises) {

        const list = Array.isArray(sourceExercises)
            ? sourceExercises
            : exercises;

        if (!window.ExerciseCategoryMap) {
            console.warn(
                "ASCEND: Exercise category map is unavailable."
            );

            return [];
        }

        return ExerciseCategoryMap.getByCategory(
            category,
            list
        );
    }

    function getWarmUps() {

        if (!window.ExerciseCategoryMap) {
            return [];
        }

        return ExerciseCategoryMap.getWarmUps();
    }

    /* =====================================
       EXERCISE ILLUSTRATIONS
    ===================================== */

    function getImagePath(exercise, frame = "start") {

        if (!exercise || !exercise.images) {
            return null;
        }

        if (exercise.images[frame]) {
            return exercise.images[frame];
        }

        const firstFrame = exercise.frames?.[0];

        if (firstFrame && exercise.images[firstFrame]) {
            return exercise.images[firstFrame];
        }

        return null;
    }

    function getImageUrl(exercise, frame = "start") {

        const path = getImagePath(exercise, frame);

        if (!path) {
            return null;
        }

        return SOURCE + path.replace(/^\/+/, "");
    }

    /*
     * Kept asynchronous for compatibility with
     * the original ExerciseLibrary interface.
     *
     * Images are served from their original
     * hosted paths. Asset Manager can add
     * persistent local caching later.
     */

    async function getImage(exercise, frame = "start") {

        const url = getImageUrl(exercise, frame);

        if (!url) {
            throw new Error(
                "No image available for this exercise."
            );
        }

        return url;
    }

    function getFrames(exercise) {

        if (!exercise || !Array.isArray(exercise.frames)) {
            return [];
        }

        return exercise.frames.slice();
    }

    /* =====================================
       EXERCISE INSTRUCTIONS
    ===================================== */

    function getInstruction(id) {

        if (!id || !window.ExerciseInstructions) {
            return null;
        }

        const instructionGroups = window.ExerciseInstructions;

        /*
         * Standard instruction files:
         * flexibility, conditioning, core,
         * fullBody, lowerBody, upperBody, warmUp.
         */

        for (const [groupName, group] of Object.entries(
            instructionGroups
        )) {

            if (groupName === "additional") {
                continue;
            }

            if (
                group &&
                typeof group === "object" &&
                group[id]
            ) {
                return group[id];
            }
        }

        /*
         * Additional instructions are nested:
         * additional.fullBody,
         * additional.upperBody, etc.
         */

        const additional = instructionGroups.additional;

        if (additional && typeof additional === "object") {

            for (const group of Object.values(additional)) {

                if (
                    group &&
                    typeof group === "object" &&
                    group[id]
                ) {
                    return group[id];
                }
            }
        }

        return null;
    }

    function hasInstruction(id) {
        return getInstruction(id) !== null;
    }

    /* =====================================
       STATUS
    ===================================== */

    function isReady() {
        return isLoaded;
    }

    function getCount() {
        return exercises.length;
    }

    /* =====================================
       PUBLIC API
    ===================================== */

    return {
        load,

        getAll,
        getById,
        search,

        getByMovementPattern,
        getByMuscle,
        getByEquipment,

        getByCategory,
        getWarmUps,

        getImagePath,
        getImageUrl,
        getImage,
        getFrames,

        getInstruction,
        hasInstruction,

        isReady,
        getCount
    };

})();

/* GLOBAL EXPORT */
window.ExerciseLibrary = ExerciseLibrary;
