import { STORAGE_KEYS, THEME } from "../core/constants.js";

export function saveTheme(theme) {

    localStorage.setItem(STORAGE_KEYS.THEME, theme);

}

export function loadTheme() {

    return localStorage.getItem(STORAGE_KEYS.THEME) ?? THEME.LIGHT;

}