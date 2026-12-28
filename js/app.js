

/* =====================================
   ASCEND: APPLICATION INITIALIZATION
===================================== */

const App = (() => {

    let isInitialized = false;

    /* =====================================
       APP: INITIALIZE MODULES
    ====================================== */

    function init() {

        if (isInitialized) return;

        NavigationModule.init();
        HomeModule.init();

        isInitialized = true;

        console.log("ASCEND: Application initialized.");

    }

    return {
        init
    };

})();

/* =====================================
   APP: START APPLICATION
===================================== */

App.init();
