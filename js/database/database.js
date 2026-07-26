const DB_NAME = "workLifeTrackerDB";
const DB_VERSION = 1;

export let db = null;

export function initializeDatabase() {

    return new Promise((resolve, reject) => {

        const request = indexedDB.open(DB_NAME, DB_VERSION);

        request.onerror = () => {

            console.error("Database failed to open.");

            reject(request.error);

        };

        request.onsuccess = () => {

            db = request.result;

            console.log("IndexedDB initialized.");

            resolve(db);

        };

        request.onupgradeneeded = (event) => {

            const database = event.target.result;

            const stores = [
                "user",
                "attendance",
                "settings",
                "salary",
                "holidays",
                "leaveCredits",
                "notes",
                "metadata",
                "futureModules"
            ];

            stores.forEach(store => {

                if (!database.objectStoreNames.contains(store)) {

                    database.createObjectStore(store, {
                        keyPath: "id",
                        autoIncrement: true
                    });

                }

            });

        };

    });

}