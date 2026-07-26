import { db } from "../database/database.js";

export async function hasUserProfile() {

    return new Promise((resolve, reject) => {

        const transaction = db.transaction("user", "readonly");
        const store = transaction.objectStore("user");

        const request = store.count();

        request.onsuccess = () => {

            resolve(request.result > 0);

        };

        request.onerror = () => {

            reject(request.error);

        };

    });

}

export async function saveUserProfile(profile) {

    return new Promise((resolve, reject) => {

        const transaction = db.transaction("user", "readwrite");
        const store = transaction.objectStore("user");

        const request = store.put({

            id: 1,

            ...profile,

            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()

        });

        request.onsuccess = () => resolve();

        request.onerror = () => reject(request.error);

    });

}

export async function getUserProfile() {

    return new Promise((resolve, reject) => {

        const transaction = db.transaction("user", "readonly");
        const store = transaction.objectStore("user");

        const request = store.get(1);

        request.onsuccess = () => {

            resolve(request.result ?? null);

        };

        request.onerror = () => {

            reject(request.error);

        };

    });

}