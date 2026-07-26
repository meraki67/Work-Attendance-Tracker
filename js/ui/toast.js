import { CONFIG } from "../core/config.js";

export function showToast(message, type = "primary") {

    const toast = document.createElement("div");

    toast.className = `toast align-items-center text-bg-${type} border-0 show`;

    toast.style.position = "fixed";
    toast.style.bottom = "20px";
    toast.style.right = "20px";
    toast.style.zIndex = "9999";

    toast.innerHTML = `
        <div class="d-flex">
            <div class="toast-body">
                ${message}
            </div>
            <button
                type="button"
                class="btn-close btn-close-white me-2 m-auto">
            </button>
        </div>
    `;

    document.body.appendChild(toast);

    toast.querySelector("button").onclick = () => toast.remove();

    setTimeout(() => {

        toast.remove();

    }, CONFIG.TOAST_DURATION);

}