import { APP } from "./constants.js";
import { getTheme, setTheme } from "./utils.js";
import { initializeDatabase } from "./database.js";
import { showToast } from "./toast.js";
import { logInfo } from "./logger.js";
import { handleError } from "./errorHandler.js";


document.addEventListener("DOMContentLoaded", async () => {

    setTheme(getTheme());

    try {

        await initializeDatabase();

    }
    catch (error) {

        handleError("Failed to initialize database.", error);

    }

    logInfo(`${APP.NAME} v${APP.VERSION} Initialized`);

    if ("serviceWorker" in navigator) {

        window.addEventListener("load", async () => {

            try {

                await navigator.serviceWorker.register("./sw.js");

                console.log("Service Worker Registered.");

            }
            catch (error) {

                console.error(error);

            }

        });

    }

    showToast("Application initialized.", "success");

});