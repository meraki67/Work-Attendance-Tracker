import { db } from "../database/database.js";

export async function addAttendance(record) {

    return new Promise((resolve, reject) => {

        const transaction = db.transaction("attendance", "readwrite");

        const store = transaction.objectStore("attendance");

        const request = store.add({

            ...record,

            createdAt: new Date().toISOString(),

            updatedAt: new Date().toISOString()

        });

        request.onsuccess = () => resolve(request.result);

        request.onerror = () => reject(request.error);

    });

}

export async function getAttendanceList() {

    return new Promise((resolve, reject) => {

        const transaction = db.transaction("attendance", "readonly");

        const store = transaction.objectStore("attendance");

        const request = store.getAll();

        request.onsuccess = () => resolve(request.result);

        request.onerror = () => reject(request.error);

    });

}