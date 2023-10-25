export default ({ src, id, exists, defer, async: asyncAttr, attrs }) => {
    return new Promise((resolve, reject) => {
        // Validate parameters
        if (typeof src !== 'string') {
            return reject(new Error('Invalid src provided.'));
        }
        if (id && typeof id !== 'string') {
            return reject(new Error('Invalid id provided.'));
        }
        if (attrs && typeof attrs !== 'object') {
            return reject(new Error('Invalid attrs provided.'));
        }

        // Check if the script already exists
        if (exists && typeof exists === 'function' && exists()) {
            return resolve({ message: 'Script already exists' });
        }

        // Create or get existing script tag
        let scriptTag;
        if (id) {
            scriptTag = document.querySelector(`script[id="${id}"]`);
            if (!scriptTag) {
                // Create a new script tag if it doesn't exist yet
                scriptTag = document.createElement("script");
                scriptTag.id = id;
            }
        } else {
            scriptTag = document.createElement("script");
        }

        // If the script is already loaded, resolve
        if (scriptTag.src) return resolve({ scriptTag });

        // Handle onload event
        const prevOnload = scriptTag.onload;
        scriptTag.onload = (event) => {
            resolve({ scriptTag });
            if (prevOnload) prevOnload(event);
        };

        // Handle error event
        const prevOnError = scriptTag.onerror;
        scriptTag.onerror = (event) => {
            reject(new Error(`Failed to load script at ${src}`));
            if (prevOnError) prevOnError(event);
        };

        // Set attributes
        scriptTag.type = "text/javascript";
        if (typeof defer === 'boolean') {
            scriptTag.defer = defer;
        }
        if (typeof asyncAttr === 'boolean') {
            scriptTag.async = asyncAttr;
        }

        // Additional attributes
        if (attrs) {
            for (let key in attrs) {
                scriptTag[key] = attrs[key]; // Direct assignment
            }
        }

        // Set the source
        scriptTag.src = src;

        // Append to document head
        document.head.appendChild(scriptTag);
    });
};