export default ({ src, id, exists, defer, attrs }) => {
    return new Promise((resolve, reject) => {
        if (exists && exists()) return resolve();

        let scriptTag = id ? document.querySelector(`script[id="${id}"]`) : document.createElement("script");

        if (scriptTag.src) return resolve({ scriptTag });

        // onload
        const prevOnload = scriptTag.onload;
        scriptTag.onload = (event) => {
            resolve({ scriptTag });
            if (prevOnload) prevOnload(event);
        };

        // onerror
        const prevOnError = scriptTag.onerror;
        scriptTag.onerror = (event) => {
            reject(new Error(`Failed to load script at ${src}`));
            if (prevOnError) prevOnError(event);
        };

        scriptTag.type = "text/javascript";
        scriptTag.defer = !!defer;
        scriptTag.async = !defer;

        if (attrs) {
            for (let key in attrs) {
                scriptTag.setAttribute(key, attrs[key]);
            }
        }

        scriptTag.src = src;
        scriptTag.id = id;

        document.head.appendChild(scriptTag);
    });
};