import { W as o, l as i } from "./wc-runtime-BREvwtdZ.js";
import { s as n } from "./styles-CMmLe2Tl.js";
import { define as s } from "@wippy-fe/proxy";
const r = { props: { type: "object", properties: { route: { type: "string", description: "Path after the Agents navigation base: empty for the list, or an agent id to open in the editor.", default: "" } } } }, p = {
  wippy: r
};
class e extends o {
  static get wippyConfig() {
    return {
      propsSchema: p.wippy.props,
      hostCssKeys: ["themeConfigUrl", "primeVueCssUrl"],
      inlineCss: n
    };
  }
  static get vueConfig() {
    return {
      ...i(() => import("./lazy-mount-Cm-LNL1_.js").then((t) => t.mountConfig), { surface: "page", loading: "Loading…", failed: "Could not load Agents. Reload the page to try again.", timeout: 3e4 })
    };
  }
}
async function f() {
  return e;
}
s(import.meta.url, e);
export {
  f as webComponent
};
//# sourceMappingURL=index.js.map
