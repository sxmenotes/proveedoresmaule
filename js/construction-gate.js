// Cambiar a true si se requiere activar temporalmente la pantalla en construcción.
(() => {
    const constructionEnabled = false;
    const localHosts = ['localhost', '127.0.0.1', '[::1]'];
    const isLocal = location.protocol === 'file:' || localHosts.includes(location.hostname);

    if (constructionEnabled && !isLocal && /\/proveedores(?:\.html)?\/?$/.test(location.pathname)) {
        location.replace(new URL('en-construccion.html', location.href).href);
    }
})();
