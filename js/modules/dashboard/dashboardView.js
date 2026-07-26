import { getUserProfile } from "../../services/userService.js";
import { getDashboardSummary } from "../../services/dashboardService.js";

export function renderDashboard() {

    setTimeout(async () => {

        const user = await getUserProfile();

        const welcomeName = document.getElementById("welcome-name");
        const company = document.getElementById("company");
        const position = document.getElementById("position");

        if (user) {

            welcomeName.textContent = user.fullName;

            company.textContent = user.company;

            position.textContent = user.position;

        }

        const summary = getDashboardSummary();

        document.getElementById("todayStatus").textContent = summary.todayStatus;

        document.getElementById("currentCutoff").textContent = summary.currentCutoff;

        document.getElementById("totalPresent").textContent = summary.totalPresent;
        document.getElementById("totalAbsent").textContent = summary.totalAbsent;
    });

    return `
        <div class="card-modern p-4">

            <h2 class="fw-bold mb-2">

                Welcome,
                <span id="welcome-name">...</span> 👋

            </h2>

            <div class="mt-3">

                <p class="mb-1">
                    <strong>Company:</strong>
                    <span id="company">-</span>
                </p>

                <p class="mb-0">
                    <strong>Position:</strong>
                    <span id="position">-</span>
                </p>

            </div>

            <div class="row g-3 mb-3">

                <div class="col-md-6">

                    <div class="card-modern p-3">

                        <small class="text-secondary">
                            Today's Status
                        </small>

                        <h4 id="todayStatus" class="fw-bold mt-2">

                            -

                        </h4>

                    </div>

                </div>

                <div class="col-md-6">

                    <div class="card-modern p-3">

                        <small class="text-secondary">
                            Current Cutoff
                        </small>

                        <h4 id="currentCutoff" class="fw-bold mt-2">

                            No Active Cutoff

                        </h4>

                    </div>

                </div>

            </div>

            <div class="row g-3 mt-2">

                <div class="col-6">

                    <div class="card-modern p-3 text-center">

                        <h3 id="totalPresent" class="fw-bold mb-1">0</h3>

                        <small class="text-secondary">Present</small>

                    </div>

                </div>

                <div class="col-6">

                    <div class="card-modern p-3 text-center">

                        <h3 id="totalAbsent" class="fw-bold mb-1">0</h3>

                        <small class="text-secondary">Absent</small>

                    </div>

                </div>

            </div>
        </div>
    `;

}