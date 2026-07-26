import { addAttendance } from "../../services/attendanceService.js";

export function renderAttendance() {

    setTimeout(() => {

        initializeAttendance();

    });

    return `
        <div class="card-modern p-4">

            <h2 class="fw-bold mb-3">

                Attendance

            </h2>

            <button
                id="btnAddAttendance"
                class="btn btn-primary">

                Add Attendance

            </button>

            <div
                class="modal fade"
                id="attendanceModal"
                tabindex="-1">

                <div class="modal-dialog modal-lg">

                    <div class="modal-content">

                        <div class="modal-header">

                            <h5 class="modal-title">

                                Add Attendance

                            </h5>

                            <button
                                type="button"
                                class="btn-close"
                                data-bs-dismiss="modal">
                            </button>

                        </div>

                        <div class="modal-body">

                            <div class="row g-3">

                                <div class="col-md-6">

                                    <label class="form-label">

                                        Date

                                    </label>

                                    <input
                                        id="attendanceDate"
                                        type="date"
                                        class="form-control">

                                </div>

                                <div class="col-md-6">

                                    <label class="form-label">

                                        Status

                                    </label>

                                    <select
                                        id="attendanceStatus"
                                        class="form-select">

                                        <option value="Present">Present</option>
                                        <option value="Absent">Absent</option>
                                        <option value="Leave">Leave</option>
                                        <option value="Rest Day">Rest Day</option>
                                        <option value="Holiday">Holiday</option>

                                    </select>

                                </div>

                            </div>

                            <div class="col-md-6">

                                <label class="form-label">

                                    Time In

                                </label>

                                <input
                                    id="attendanceTimeIn"
                                    type="time"
                                    class="form-control">

                            </div>

                            <div class="col-md-6">

                                <label class="form-label">

                                    Time Out

                                </label>

                                <input
                                    id="attendanceTimeOut"
                                    type="time"
                                    class="form-control">

                            </div>

                            <div class="col-md-4">

                                <label class="form-label">

                                    OT Hours

                                </label>

                                <input
                                    id="attendanceOT"
                                    type="number"
                                    class="form-control"
                                    min="0"
                                    step="0.5"
                                    value="0">

                            </div>

                            <div class="col-md-4">

                                <div class="form-check mt-4">

                                    <input
                                        id="attendanceNightShift"
                                        class="form-check-input"
                                        type="checkbox">

                                    <label
                                        class="form-check-label">

                                        Night Shift

                                    </label>

                                </div>

                            </div>

                            <div class="col-md-4">

                                <div class="form-check mt-4">

                                    <input
                                        id="attendanceStraightDuty"
                                        class="form-check-input"
                                        type="checkbox">

                                    <label
                                        class="form-check-label">

                                        Straight Duty

                                    </label>

                                </div>

                            </div>

                        </div>

                        <div class="modal-footer">

                            <button
                                class="btn btn-secondary"
                                data-bs-dismiss="modal">

                                Cancel

                            </button>

                            <button
                                id="btnSaveAttendance"
                                class="btn btn-primary">

                                Save

                            </button>

                        </div>

                    </div>

                </div>

            </div>

        </div>
    `;

}

export function initializeAttendance() {

    const button = document.getElementById("btnAddAttendance");

    if (!button) {

        return;

    }

    button.addEventListener("click", () => {

        const modal = new bootstrap.Modal(
            document.getElementById("attendanceModal")
        );

        modal.show();

        document
            .getElementById("btnSaveAttendance")
            ?.addEventListener("click", saveAttendance);

    });

}

async function saveAttendance() {

    const record = {

        date: document.getElementById("attendanceDate").value,

        status: document.getElementById("attendanceStatus").value,

        timeIn: document.getElementById("attendanceTimeIn").value,

        timeOut: document.getElementById("attendanceTimeOut").value,

        otHours: Number(document.getElementById("attendanceOT").value),

        nightShift: document.getElementById("attendanceNightShift").checked,

        straightDuty: document.getElementById("attendanceStraightDuty").checked

    };

    await addAttendance(record);

    alert("Attendance saved successfully.");

}