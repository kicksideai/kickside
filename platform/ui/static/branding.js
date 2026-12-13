import { W as o, l as n } from "./wc-runtime-BwVTjJRc.js";
import { s as i } from "./styles-DTewFAZ2.js";
import { define as a } from "@wippy-fe/proxy";
class e extends o {
  static get wippyConfig() {
    return {
      propsSchema: { type: "object", properties: {} },
      hostCssKeys: ["themeConfigUrl", "primeVueCssUrl"],
      inlineCss: i
    };
  }
  static get vueConfig() {
    return n(() => import("./BrandingSetup-rrNM_jjz.js").then((t) => ({ rootComponent: t.default })), { surface: "compact", loading: "Loading…", failed: "Could not load the logo and layout settings. Reload the page to try again.", delay: 200, timeout: 3e4 });
  }
}
async function m() {
  return e;
}
a(import.meta.url, e);
export {
  m as webComponent
};
//# sourceMappingURL=branding.js.map
