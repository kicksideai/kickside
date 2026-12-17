import { W as o, l as p } from "./wc-runtime-BwVTjJRc.js";
import { s as i } from "./styles-B3bcIttW.js";
import { define as n } from "@wippy-fe/proxy";
const r = { props: { type: "object", properties: {} } }, s = {
  wippy: r
};
class e extends o {
  static get wippyConfig() {
    return {
      propsSchema: s.wippy.props,
      hostCssKeys: ["themeConfigUrl", "primeVueCssUrl"],
      inlineCss: i
    };
  }
  static get vueConfig() {
    return {
      ...p(() => import("./lazy-mount-iTrRnDES.js").then((t) => t.mountConfig), { surface: "page", loading: "Loading…", failed: "Could not load Appearance. Reload the page to try again.", timeout: 3e4 })
    };
  }
}
async function g() {
  return e;
}
n(import.meta.url, e);
export {
  g as webComponent
};
//# sourceMappingURL=index.js.map
