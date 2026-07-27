import { getUserProfile } from "../../services/userService.js";
import { getDashboardSummary } from "../../services/dashboardService.js";

export function renderDashboard() {

    setTimeout(async () => {

        const user = await getUserProfile();

        const currentHour = new Date().getHours();

        let greeting = "Good Evening";

        if (currentHour < 12) {

            greeting = "Good Morning";

        } else if (currentHour < 18) {

            greeting = "Good Afternoon";

        }

        document.getElementById("greeting").textContent = greeting;

        const welcomeName = document.getElementById("welcome-name");
        const company = document.getElementById("company");
        const position = document.getElementById("position");

        if (user) {

            welcomeName.textContent = user.fullName;

            company.textContent = user.company;

            position.textContent = user.position;

        }

        const summary = await getDashboardSummary();

        document.getElementById("todayStatus").textContent = summary.todayStatus;

        document.getElementById("todayStatusDate").textContent =
            new Date().toLocaleDateString();

        const formattedCutoff = `${summary.startDate.toLocaleDateString(
            "en-US",
            {
                month: "long",
                day: "numeric"
            }
        )} – ${summary.endDate.toLocaleDateString(
            "en-US",
            {
                month: "long",
                day: "numeric",
                year: "numeric"
            }
        )}`;

        document.getElementById("currentCutoff").textContent =
            formattedCutoff;

        document.getElementById("totalPresent").textContent = summary.present;

        document.getElementById("totalAbsent").textContent = summary.absent;

        document.getElementById("totalLeave").textContent = summary.leave;

        document.getElementById("totalHoliday").textContent = summary.holiday;

        document.getElementById("totalRestDay").textContent = summary.restDay;

        document.getElementById("totalOTHours").textContent = summary.otHours;

        document.getElementById("totalNightShift").textContent =
            summary.nightShift;

        document.getElementById("totalStraightDuty").textContent =
            summary.straightDuty;

        document.getElementById("totalWorkDays").textContent =
            summary.totalWorkDays;
        
        document.getElementById("attendanceRate").textContent =
            `${summary.attendanceRate}%`;

        document.getElementById("attendanceRateBar").style.width =
            `${summary.attendanceRate}%`;

        document.getElementById("cutoffProgress").textContent =
            `${summary.cutoffProgress}%`;

        document.getElementById("cutoffProgressBar").style.width =
            `${summary.cutoffProgress}%`;

        document.getElementById("remainingCutoffDays").textContent =
            summary.remainingCutoffDays;

        document.getElementById("dashboardAddAttendance")
            ?.addEventListener("click", () => {

                document.querySelector(
                    '[data-page="attendance"]'
                )?.click();

            });

        document.getElementById("dashboardViewAttendance")
            ?.addEventListener("click", () => {

                document.querySelector(
                    '[data-page="attendance"]'
                )?.click();

            });
    });

    return `
        <div class="card-modern p-4">

            <h2 class="fw-bold mb-1">

                <span id="greeting"></span>,
                <span id="welcome-name">...</span> 👋

            </h2>

            <p class="text-secondary mb-4">

                Welcome back to your Work Life Tracker.

            </p>

            <div class="mt-4 mb-4">

                <p class="mb-1">
                    <strong>Company:</strong>
                    <span id="company">-</span>
                </p>

                <p class="mb-0">
                    <strong>Position:</strong>
                    <span id="position">-</span>
                </p>

            </div>

            <div class="row g-4 mb-4">

                <div class="col-md-6">

                    <div class="card-modern p-3">

                        <small class="text-secondary">
                            Today's Status
                        </small>

                        <h4 id="todayStatus" class="fw-bold mt-2 text-primary">

                            -

                        </h4>

                        <small id="todayStatusDate" class="text-secondary">

                            --

                        </small>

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

                        <small class="text-secondary">

                            Present

                        </small>

                    </div>

                </div>

                <div class="col-6">

                    <div class="card-modern p-3 text-center">

                        <h3 id="totalAbsent" class="fw-bold mb-1">0</h3>

                        <small class="text-secondary">

                            Absent

                        </small>

                    </div>

                </div>

                <div class="col-6">

                    <div class="card-modern p-3 text-center">

                        <h3 id="totalLeave" class="fw-bold mb-1">0</h3>

                        <small class="text-secondary">

                            Leave

                        </small>

                    </div>

                </div>

                <div class="col-6">

                    <div class="card-modern p-3 text-center">

                        <h3 id="totalHoliday" class="fw-bold mb-1">0</h3>

                        <small class="text-secondary">

                            Holiday

                        </small>

                    </div>

                </div>

                <div class="col-6">

                    <div class="card-modern p-3 text-center">

                        <h3 id="totalRestDay" class="fw-bold mb-1">0</h3>

                        <small class="text-secondary">

                            Rest Day

                        </small>

                    </div>

                </div>

                <div class="col-6">

                    <div class="card-modern p-3 text-center">

                        <h3 id="totalOTHours" class="fw-bold mb-1">

                            0

                        </h3>

                        <small class="text-secondary">

                            OT Hours

                        </small>

                    </div>

                </div>

                <div class="col-6">

                    <div class="card-modern p-3 text-center">

                        <h3 id="totalNightShift" class="fw-bold mb-1">0</h3>

                        <small class="text-secondary">

                            Night Shift

                        </small>

                    </div>

                </div>

                <div class="col-6">

                    <div class="card-modern p-3 text-center">

                        <h3 id="totalStraightDuty" class="fw-bold mb-1">0</h3>

                        <small class="text-secondary">

                            Straight Duty

                        </small>

                    </div>

                </div>

            </div>

            <div class="row g-3 mt-4">

                <div class="col-6">

                    <div class="card-modern p-3 h-100">

                        <small class="text-secondary">

                            Total Work Days

                        </small>

                        <h2 id="totalWorkDays" class="fw-bold mt-2">

                            0

                        </h2>

                    </div>

                </div>

                <div class="col-6">

                    <div class="card-modern p-3 h-100">

                        <small class="text-secondary">

                            Attendance Rate

                        </small>

                        <div class="progress mt-2" style="height: 10px;">

                            <div
                                id="attendanceRateBar"
                                class="progress-bar"
                                role="progressbar"
                                style="width: 0%;">

                            </div>

                        </div>

                        <h5 id="attendanceRate" class="mt-3 mb-0">

                            0%

                        </h5>

                    </div>

                </div>

                <div class="col-6">

                    <div class="card-modern p-3 h-100">

                        <small class="text-secondary">

                            Cutoff Progress

                        </small>

                        <div class="progress mt-2" style="height: 10px;">

                            <div
                                id="cutoffProgressBar"
                                class="progress-bar bg-success"
                                role="progressbar"
                                style="width: 0%;">

                            </div>

                        </div>

                        <h5 id="cutoffProgress" class="mt-3 mb-0">

                            0%

                        </h5>

                    </div>

                </div>

                <div class="col-6">

                    <div class="card-modern p-3 h-100">

                        <small class="text-secondary">

                            Remaining Days

                        </small>

                        <h2
                            id="remainingCutoffDays"
                            class="fw-bold mt-2">

                            0

                        </h2>

                    </div>

                </div>

            </div>

            <div class="card-modern p-3 mt-3">

                <h5 class="mb-3">

                    Quick Actions

                </h5>

                <div class="d-grid gap-2">

                    <button
                        id="dashboardAddAttendance"
                        class="btn btn-primary">

                        <i class="bi bi-plus-circle me-2"></i>

                        Add Attendance

                    </button>

                    <button
                        id="dashboardViewAttendance"
                        class="btn btn-outline-primary">

                        <i class="bi bi-clock-history me-2"></i>

                        Attendance History

                    </button>

                </div>

            </div>
        </div>
    `;

}