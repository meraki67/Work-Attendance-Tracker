import { saveUserProfile } from "../../services/userService.js";
import { navigate } from "../../core/router.js";
import { showToast } from "../../ui/toast.js";

export function initializeSetup() {

    const button = document.getElementById("btnContinue");

    if (!button) return;

    button.addEventListener("click", async () => {

        const fullName = document.getElementById("fullName").value.trim();
        const company = document.getElementById("company").value.trim();
        const position = document.getElementById("position").value.trim();

        if (!fullName || !company || !position) {

            showToast("Please complete all fields.", "warning");

            return;

        }

        try {

            await saveUserProfile({

                fullName,
                company,
                position

            });

            showToast("Profile saved successfully.", "success");

            navigate("dashboard");

        }
        catch (error) {

            showToast("Failed to save profile.", "danger");

            console.error(error);

        }

    });

}