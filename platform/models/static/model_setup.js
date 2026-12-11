import { W as o, l as i, P as s } from "./wc-runtime-DYOSFvWw.js";
import { s as r } from "./styles-CKdwMIOd.js";
import { define as n } from "@wippy-fe/proxy";
class e extends o {
  static get wippyConfig() {
    return {
      propsSchema: { type: "object", properties: {} },
      hostCssKeys: ["themeConfigUrl", "primeVueCssUrl", "iframeCssUrl"],
      inlineCss: r
    };
  }
  static get vueConfig() {
    return i(() => import("./ModelSetup-75vxabWO.js").then((t) => ({ rootComponent: t.default, plugins: [s] })), { surface: "compact", loading: "Loading model setup…", failed: "Could not load the model setup. Reload the page to try again.", delay: 200, timeout: 3e4 });
  }
}
async function u() {
  return e;
}
n(import.meta.url, e);
export {
  u as webComponent
};
//# sourceMappingURL=model_setup.js.map
