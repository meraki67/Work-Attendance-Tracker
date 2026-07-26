import { saveTheme, loadTheme } from "./storage.js";

export function setTheme(theme) {

    document.documentElement.setAttribute("data-theme", theme);

    saveTheme(theme);

}

export function getTheme() {

    return loadTheme();

}