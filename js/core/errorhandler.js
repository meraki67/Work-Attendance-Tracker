import { logError } from "./logger.js";
import { showToast } from "../ui/toast.js";

export function handleError(message, error = null) {

    logError(message, error);

    showToast(message, "danger");

}