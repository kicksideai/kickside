import { W as o, l as n } from "./wc-runtime-P07ojyjC.js";
import { r as i, s } from "./icons-C1BFPOir.js";
import { define as p } from "@wippy-fe/proxy";
const r = { props: { type: "object", properties: {} } }, a = {
  wippy: r
};
i();
class e extends o {
  static get wippyConfig() {
    return {
      propsSchema: a.wippy.props,
      hostCssKeys: ["themeConfigUrl", "primeVueCssUrl"],
      inlineCss: s
    };
  }
  static get vueConfig() {
    return {
      ...n(() => import("./lazy-mount-B_mMtISm.js").then((t) => t.mountConfig), { surface: "page", loading: "Loading…", failed: "Could not load the connections page. Reload the page to try again.", timeout: 3e4 })
    };
  }
}
async function u() {
  return e;
}
p(import.meta.url, e);
export {
  u as webComponent
};
//# sourceMappingURL=index.js.map
