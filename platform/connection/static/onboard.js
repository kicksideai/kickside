import { W as o, l as n, P as s } from "./wc-runtime-P07ojyjC.js";
import { r as i, s as r } from "./icons-MWmOqNVK.js";
import { define as a } from "@wippy-fe/proxy";
i();
class e extends o {
  static get wippyConfig() {
    return {
      propsSchema: { type: "object", properties: {} },
      hostCssKeys: ["themeConfigUrl", "iframeCssUrl", "primeVueCssUrl"],
      inlineCss: r
    };
  }
  static get vueConfig() {
    return n(() => import("./Onboard-B4bOiiBh.js").then((t) => ({ rootComponent: t.default, plugins: [s] })), { surface: "compact", loading: "Loading services…", failed: "Could not load the connections step. Reload the page to try again.", delay: 200, timeout: 3e4 });
  }
}
async function u() {
  return e;
}
a(import.meta.url, e);
export {
  u as webComponent
};
//# sourceMappingURL=onboard.js.map
