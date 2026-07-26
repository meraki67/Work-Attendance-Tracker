import { navigate } from "../core/router.js";

export function renderNavigation() {

    return `
        <nav class="navbar navbar-expand-lg bg-white shadow-sm">

            <div class="container-fluid">

                <span class="navbar-brand fw-bold">
                    Work Life Tracker
                </span>

                <div>

                    <button
                        id="navDashboard"
                        class="btn btn-outline-primary btn-sm me-2">

                        Dashboard

                    </button>

                    <button
                        id="navAttendance"
                        class="btn btn-primary btn-sm">

                        Attendance

                    </button>

                </div>

            </div>

        </nav>
    `;

}

export function initializeNavigation() {

    document
        .getElementById("navDashboard")
        ?.addEventListener("click", () => navigate("dashboard"));

    document
        .getElementById("navAttendance")
        ?.addEventListener("click", () => navigate("attendance"));

}