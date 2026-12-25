import { W as s, n as o } from "./wc-runtime-BBSBE2tV.js";
import { r } from "./hostIcons-BLvs-uct.js";
import { s as i } from "./styles-Br3qUgMq.js";
import { define as n } from "@wippy-fe/proxy";
r();
class e extends s {
  static get wippyConfig() {
    return {
      propsSchema: {
        type: "object",
        properties: {
          surface: {
            type: "string",
            enum: ["sessions", "sidebar"],
            default: "sidebar",
            description: "Selects the empty-chat profile for the Sessions page or the host sidebar."
          }
        }
      },
      hostCssKeys: ["themeConfigUrl", "primeVueCssUrl"],
      inlineCss: i
    };
  }
  static get vueConfig() {
    return o(
      () => import("./chat_empty_state-mount-dwQHm0Hf.js").then((t) => t.mountConfig),
      {
        surface: "page",
        loading: "Loading…",
        failed: "Could not load the chat start screen. Reload the page to try again.",
        timeout: 3e4
      }
    );
  }
}
async function c() {
  return e;
}
n(import.meta.url, e);
export {
  c as webComponent
};
//# sourceMappingURL=chat_empty_state.js.map
