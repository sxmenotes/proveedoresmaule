// Cambiar a false cuando el sitio esté listo para abrir al público.
(() => {
    const constructionEnabled = true;
    const localHosts = ['localhost', '127.0.0.1', '[::1]'];
    const isLocal = location.protocol === 'file:' || localHosts.includes(location.hostname);

    if (constructionEnabled && !isLocal) {
        location.replace(new URL('en-construccion.html', location.href).href);
    }
})();
