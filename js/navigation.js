
/* =====================================
   ASCEND: NAVIGATION MODULE
===================================== */

const NavigationModule = (() => {

    const screens = {
        home: "homeScreen",
        motion: "motionScreen",
        nourish: "nourishScreen",
        fortune: "fortuneScreen",
        rhythm: "rhythmScreen",
        profile: "profileScreen"
    };

    let currentScreen = "home";
    let isInitialized = false;

    /* =====================================
       NAVIGATION: SHOW SCREEN
    ====================================== */

    function showScreen(screenName) {

        const targetId = screens[screenName];

        if (!targetId) {
            console.warn("ASCEND: Unknown screen:", screenName);
            return;
        }

        Object.entries(screens).forEach(([name, id]) => {

            const element = document.getElementById(id);

            if (!element) return;

            const isActive = name === screenName;

            element.hidden = !isActive;
            element.classList.toggle("screen--active", isActive);
            element.setAttribute("aria-hidden", String(!isActive));

        });

        currentScreen = screenName;

        window.scrollTo({
            top: 0,
            behavior: "instant"
        });

    }

    /* =====================================
       NAVIGATION: CLICK HANDLER
    ====================================== */

    function handleNavigation(event) {

        const button = event.target.closest("[data-navigate]");

        if (!button) return;

        const destination = button.dataset.navigate;

        showScreen(destination);

    }

    /* =====================================
       NAVIGATION: INITIALIZATION
    ====================================== */

    function init() {

        if (isInitialized) return;

        document.addEventListener("click", handleNavigation);

        showScreen("home");

        isInitialized = true;

    }

    /* =====================================
       NAVIGATION: PUBLIC METHODS
    ====================================== */

    return {
        init,
        showScreen,

        getCurrentScreen() {
            return currentScreen;
        }
    };

})();

