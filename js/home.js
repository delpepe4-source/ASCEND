

/* =====================================
   ASCEND: HOME MODULE
===================================== */

const HomeModule = (() => {

    let isInitialized = false;

    /* =====================================
       HOME: INITIALIZATION
    ====================================== */

    function init() {

        if (isInitialized) return;

        const homeScreen = document.getElementById("homeScreen");

        if (!homeScreen) {
            console.error("ASCEND: Home screen element not found.");
            return;
        }

        initializeHome();

        isInitialized = true;

    }

    /* =====================================
       HOME: INITIALIZE HOME CONTENT
    ====================================== */

    function initializeHome() {

        initializeModuleCards();
        initializeSchedule();

    }

    /* =====================================
       HOME: MODULE CARDS
    ====================================== */

    function initializeModuleCards() {

        const moduleCards = document.querySelectorAll(
            "#homeScreen .module-card"
        );

        moduleCards.forEach(card => {

            card.addEventListener("click", () => {

                const destination = card.dataset.navigate;

                if (!destination) return;

                if (typeof NavigationModule !== "undefined") {
                    NavigationModule.showScreen(destination);
                }

            });

        });

    }

    /* =====================================
       HOME: TODAY'S RHYTHM
    ====================================== */

    function initializeSchedule() {

        const schedule = document.getElementById("homeSchedule");

        if (!schedule) return;

        /*
         * The schedule will be connected to the
         * Rhythm module when that module is built.
         *
         * Do not display sample activities as
         * real user data.
         */

    }

    /* =====================================
       HOME: PUBLIC METHODS
    ====================================== */

    return {
        init
    };

})();
