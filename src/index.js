/**
 * Creates and adds a new script tag to the head of the document.
 *
 * @param {Object} args - The arguments for the function.
 * @param {string} args.src - The source URL of the script.
 * @param {string} [args.id] - The ID of the script tag.
 * @param {Function} [args.exists] - Function to check if the script already exists, should return a boolean.
 * @param {boolean} [args.defer] - If true, script execution is deferred until the page has finished parsing. Defaults to asynchronous loading if not provided.
 * @param {Object} [args.attrs] - Additional attributes to set on the script tag.
 * @returns {Promise} - A Promise that resolves when the script loads or if it already exists, rejects when the script fails to load.
 */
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