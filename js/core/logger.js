import { CONFIG } from "./config.js";

function format(level, message) {
    return `[${level}] ${new Date().toLocaleTimeString()} - ${message}`;
}

export function logInfo(message) {
    if (CONFIG.DEBUG) {
        console.info(format("INFO", message));
    }
}

export function logWarn(message) {
    console.warn(format("WARN", message));
}

export function logError(message, error = null) {
    console.error(format("ERROR", message), error);
}

export function logDebug(message) {
    if (CONFIG.DEBUG) {
        console.debug(format("DEBUG", message));
    }
}