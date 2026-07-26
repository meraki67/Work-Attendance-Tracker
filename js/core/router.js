const routes = new Map();

export function registerRoute(name, renderFunction) {

    routes.set(name, renderFunction);

}

export function navigate(name) {

    const render = routes.get(name);

    if (!render) {

        console.error(`Route "${name}" not found.`);

        return;

    }

    const mainContent = document.getElementById("main-content");

    if (!mainContent) return;

    mainContent.innerHTML = render();

}