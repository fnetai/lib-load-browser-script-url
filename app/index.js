import loadScriptUrl from "../src";

export default ({ container }) => {

    return async (args) => {
        let result = await loadScriptUrl({
            src: "https://pm.azerioncircle.com/@bygd/focus/0.5.6/dist/app/iife/index.js",
            async: true,
        });
        console.log(result);

        result = await loadScriptUrl({
            src: "https://pm.azerioncircle.com/p/focus",
            exists: () => !!window.gdfocus,
            defer: true,
        });

        console.log(result);

        result = await loadScriptUrl({
            src: "https://pm.azerioncircle.com/p/focus",
            id: "test"
        });
        console.log(result);

        result = await loadScriptUrl({
            src: "https://pm.azerioncircle.com/p/focus",
            id: "test"
        });
        console.log(result);
    }
}