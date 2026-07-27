import { getAttendanceList } from "./attendanceService.js";

import {
    getCurrentCutoff,
    isDateInCurrentCutoff
} from "../utils/cutoff.js";

export async function getDashboardSummary() {

    const records = await getAttendanceList();

    const currentRecords = records.filter(record =>
        isDateInCurrentCutoff(record.date)
    );

    const totalWorkDays = currentRecords.filter(record =>
        record.status === "Present" ||
        record.status === "Leave" ||
        record.status === "Absent"
    ).length;

    const {
        startDate,
        endDate
    } = getCurrentCutoff();

    const totalCutoffDays = Math.floor(
        (endDate - startDate) / (1000 * 60 * 60 * 24)
    ) + 1;

    const remainingCutoffDays = Math.max(
        totalCutoffDays - completedDays,
        0
    );

    const completedDays = currentRecords.length;

    const cutoffProgress = Math.min(
        Math.round((completedDays / totalCutoffDays) * 100),
        100
    );

    const today = new Date().toISOString().split("T")[0];

    const todayRecord = records.find(record => record.date === today);

    const attendanceRate = totalWorkDays === 0
        ? 0
        : Math.round((currentRecords.filter(
            record => record.status === "Present"
        ).length / totalWorkDays) * 100);

    return {

        todayStatus: todayRecord?.status ?? "-",

        startDate,

        endDate,

        present: currentRecords.filter(r => r.status === "Present").length,

        absent: currentRecords.filter(r => r.status === "Absent").length,

        leave: currentRecords.filter(r => r.status === "Leave").length,

        holiday: currentRecords.filter(r => r.status === "Holiday").length,

        restDay: currentRecords.filter(r => r.status === "Rest Day").length,

        otHours: currentRecords.reduce(
            (total, record) => total + Number(record.otHours || 0),
            0
        ),

        nightShift: currentRecords.filter(
            record => record.nightShift
        ).length,

        straightDuty: currentRecords.filter(
            record => record.straightDuty
        ).length,

        totalWorkDays,

        attendanceRate,

        cutoffProgress,

        remainingCutoffDays,

        nightShift: currentRecords.filter(r => r.nightShift).length,

        straightDuty: currentRecords.filter(r => r.straightDuty).length

    };

}