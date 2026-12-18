import { P as r, d as i, e as s } from "./wc-runtime-DbNRIFJ8.js";
import { defineComponent as u, h as m } from "vue";
import { c as a } from "./ProviderProfileEditor.vue_vue_type_script_setup_true_lang-B11468vc.js";
function p(o) {
  return u({
    name: `provider-editor-${o}`,
    setup() {
      const n = i(), e = s();
      return () => m(a, {
        ...n.value,
        specKey: o,
        onSave: (t) => e("save", t),
        onCancel: () => e("cancel", void 0),
        onTest: () => e("test", void 0)
      });
    }
  });
}
function v(o) {
  return { rootComponent: p(o), plugins: [r] };
}
export {
  v as editorMountConfig
};
//# sourceMappingURL=provider-editor-mount-DyNx1txe.js.map
