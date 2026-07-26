import { initializeSetup } from "./setupController.js";

export function renderSetup() {

    setTimeout(initializeSetup);
    
    return `
        <div class="card-modern p-4">

            <h2 class="fw-bold mb-4">
                Welcome 👋
            </h2>

            <div class="mb-3">
                <label class="form-label">Full Name</label>
                <input
                    id="fullName"
                    type="text"
                    class="form-control"
                    placeholder="Enter your full name">
            </div>

            <div class="mb-3">
                <label class="form-label">Company</label>
                <input
                    id="company"
                    type="text"
                    class="form-control"
                    placeholder="Enter your company">
            </div>

            <div class="mb-4">
                <label class="form-label">Position</label>
                <input
                    id="position"
                    type="text"
                    class="form-control"
                    placeholder="Enter your position">
            </div>

            <button
                id="btnContinue"
                class="btn btn-primary w-100">

                Continue

            </button>

        </div>
    `;

}