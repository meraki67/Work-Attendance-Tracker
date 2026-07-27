import {
    addAttendance,
    getAttendanceList,
    deleteAttendance,
    updateAttendance
} from "../../services/attendanceService.js";

import {
    getCurrentCutoff,
    isDateInCurrentCutoff
} from "../../utils/cutoff.js";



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
        

        <div class="card-modern p-4 mt-3">

            <h5 class="mb-3">

                Attendance Records

            </h5>

            <div class="mb-3">

                <h5 id="currentCutoffLabel">

                    Current Cutoff

                </h5>

            </div>

            <div class="row g-3 mb-4">

                <div class="col-md-3">

                    <div class="card border-0 shadow-sm">

                        <div class="card-body">

                            <h6 class="text-muted">

                                Present

                            </h6>

                            <h3 id="summaryPresent">0</h3>

                        </div>

                    </div>

                </div>

                <div class="col-md-3">

                    <div class="card border-0 shadow-sm">

                        <div class="card-body">

                            <h6 class="text-muted">

                                Absent

                            </h6>

                            <h3 id="summaryAbsent">0</h3>

                        </div>

                    </div>

                </div>

                <div class="col-md-3">

                    <div class="card border-0 shadow-sm">

                        <div class="card-body">

                            <h6 class="text-muted">

                                Leave

                            </h6>

                            <h3 id="summaryLeave">0</h3>

                        </div>

                    </div>

                </div>

                <div class="col-md-3">

                    <div class="card border-0 shadow-sm">

                        <div class="card-body">

                            <h6 class="text-muted">

                                OT Hours

                            </h6>

                            <h3 id="summaryOT">0</h3>

                        </div>

                    </div>

                </div>

            </div>

            <div class="table-responsive">

                <table class="table table-hover align-middle">

                    <thead>

                        <tr>

                            <th>Date</th>
                            <th>Status</th>
                            <th>Time In</th>
                            <th>Time Out</th>
                            <th>OT</th>
                            <th>Night Shift</th>
                            <th>Straight Duty</th>
                            <th class="text-center">Actions</th>

                        </tr>

                    </thead>

                    <tbody id="attendanceTableBody">

                        <tr>

                            <td colspan="5" class="text-center text-secondary">

                                No attendance records.

                            </td>

                        </tr>

                    </tbody>

                </table>

            </div>

        </div>

        `;
}

function updateAttendanceSummary(records) {

    const currentCutoffRecords = records.filter(record =>
        isDateInCurrentCutoff(record.date)
    );
    
    const {

        startDate,

        endDate

    } = getCurrentCutoff();


    const formattedCutoff1 = `${summary.startDate.toLocaleDateString(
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
    
    document.getElementById("currentCutoffLabel").textContent =
            formattedCutoff1;
    document.getElementById("currentCutoffLabel").textContent =
        `Current Cutoff: ${startDate.toLocaleDateString()} - ${endDate.toLocaleDateString()}`;


    const present = currentCutoffRecords.filter(r => r.status === "Present").length;

    const absent = currentCutoffRecords.filter(r => r.status === "Absent").length;

    const leave = currentCutoffRecords.filter(r => r.status === "Leave").length;

    const ot = currentCutoffRecords.reduce(

        (total, record) =>
            total + Number(record.otHours || 0),

        0

    );

    document.getElementById("summaryPresent").textContent = present;

    document.getElementById("summaryAbsent").textContent = absent;

    document.getElementById("summaryLeave").textContent = leave;

    document.getElementById("summaryOT").textContent = ot;

}

async function loadAttendanceTable() {

    const tbody = document.getElementById("attendanceTableBody");

    if (!tbody) {

        return;

    }

    const records = await getAttendanceList();
    updateAttendanceSummary(records);

    if (records.length === 0) {

        tbody.innerHTML = `

            <tr>

                <td colspan="7" class="text-center text-secondary">

                    No attendance records.

                </td>

            </tr>

        `;

        return;

    }

    tbody.innerHTML = records.map(record => `

        <tr>

            <td>${record.date}</td>

            <td>${record.status}</td>

            <td>${record.timeIn || "-"}</td>

            <td>${record.timeOut || "-"}</td>

            <td>${record.otHours}</td>

            <td>${record.nightShift ? "Yes" : "No"}</td>

            <td>${record.straightDuty ? "Yes" : "No"}</td>

            <td class="text-center">

                <button
                    class="btn btn-sm btn-outline-primary btn-edit-attendance"
                    data-id="${record.id}">

                    <i class="bi bi-pencil"></i>

                </button>

                <button
                    class="btn btn-sm btn-outline-danger btn-delete-attendance"
                    data-id="${record.id}">

                    <i class="bi bi-trash"></i>

                </button>

            </td>

        </tr>

    `).join("");

}

export function initializeAttendance() {

    loadAttendanceTable();

    const button = document.getElementById("btnAddAttendance");

    if (!button) {

        return;

    }

    const saveButton = document.getElementById("btnSaveAttendance");

    document.addEventListener("click", async (event) => {

        const deleteButton = event.target.closest(".btn-delete-attendance");

        if (!deleteButton) {

            return;

        }

        const confirmed = confirm("Delete this attendance record?");

        if (!confirmed) {

            return;

        }

        await deleteAttendance(Number(deleteButton.dataset.id));

        await loadAttendanceTable();

    });

    document.addEventListener("click", async (event) => {

        const editButton = event.target.closest(".btn-edit-attendance");

        if (!editButton) {

            return;

        }

        const id = Number(editButton.dataset.id);

        const records = await getAttendanceList();

        const record = records.find(item => item.id === id);

        if (!record) {

            return;

        }

        editingAttendanceId = record.id;

        document.getElementById("attendanceDate").value = record.date;

        document.getElementById("attendanceStatus").value = record.status;

        document.getElementById("attendanceTimeIn").value = record.timeIn || "";

        document.getElementById("attendanceTimeOut").value = record.timeOut || "";

        document.getElementById("attendanceOT").value = record.otHours;

        document.getElementById("attendanceNightShift").checked = record.nightShift;

        document.getElementById("attendanceStraightDuty").checked = record.straightDuty;

        document.querySelector("#attendanceModal .modal-title").textContent =
            "Edit Attendance";

        const modal = new bootstrap.Modal(

            document.getElementById("attendanceModal")

        );

        modal.show();

    });

    saveButton?.addEventListener("click", saveAttendance);

    button.addEventListener("click", () => {

        editingAttendanceId = null;

        document.querySelector("#attendanceModal .modal-title").textContent =
            "Add Attendance";

        const modal = new bootstrap.Modal(
            document.getElementById("attendanceModal")
        );

        modal.show();

    });

}

let editingAttendanceId = null;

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

    if (!record.date) {

        alert("Please select a date.");

        return;

    }

    if (
        record.status === "Present" &&
        (!record.timeIn || !record.timeOut)
    ) {

        alert("Time In and Time Out are required for Present status.");

        return;

    }

    if (record.otHours < 0) {

        alert("OT Hours cannot be negative.");

        return;

    }

    if (editingAttendanceId !== null) {

        await updateAttendance({

            id: editingAttendanceId,

            ...record

        });

        editingAttendanceId = null;

    } else {

        await addAttendance(record);

    }

    await loadAttendanceTable();

    const modalElement = document.getElementById("attendanceModal");

    bootstrap.Modal.getInstance(modalElement)?.hide();

    document.getElementById("attendanceDate").value = "";

    document.getElementById("attendanceStatus").value = "Present";

    document.getElementById("attendanceTimeIn").value = "";

    document.getElementById("attendanceTimeOut").value = "";

    document.getElementById("attendanceOT").value = 0;

    document.getElementById("attendanceNightShift").checked = false;

    document.getElementById("attendanceStraightDuty").checked = false;
    

}