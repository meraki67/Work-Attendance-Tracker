import { APP } from "./constants.js";
import { registerRoute, navigate } from "./router.js";
import { getTheme, setTheme } from "../utils/utils.js";
import { initializeDatabase } from "../database/database.js";
import { showToast } from "../ui/toast.js";
import { logInfo } from "./logger.js";
import { handleError } from "./errorHandler.js";
import { renderLayout } from "../ui/layout.js";
import { renderDashboard } from "../modules/dashboard/dashboardView.js";
import { hasUserProfile } from "../services/userService.js";
import { renderSetup } from "../modules/setup/setupView.js";
import { renderAttendance } from "../modules/attendance/attendanceView.js";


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
    document.getElementById("app").innerHTML = renderLayout();
    registerRoute("dashboard", renderDashboard);
    registerRoute("attendance", renderAttendance);

    registerRoute("setup", renderSetup);

    if (await hasUserProfile()) {

        navigate("dashboard");

    }
    else {

        navigate("setup");

    }

});