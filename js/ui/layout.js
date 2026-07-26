import {
    renderNavigation,
    initializeNavigation
} from "./navigation.js";

export function renderLayout() {

    setTimeout(initializeNavigation);
    
    return `
        ${renderNavigation()}

        <div id="layout">

            <main
                id="main-content"
                class="container py-4">

            </main>

        </div>
    `;

}