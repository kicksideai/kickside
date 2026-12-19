import { s } from "./wc-runtime-D-UdhneU.js";
import { openBlock as a, createElementBlock as l, mergeProps as c, createElementVNode as f } from "vue";
const o = "data-kx-cut-title";
function C(t) {
  return t.scrollWidth > t.clientWidth + 1 ? !0 : t.scrollHeight > t.clientHeight + 1;
}
function i(t, r) {
  const e = (r ?? t.textContent ?? "").replace(/\s+/g, " ").trim();
  if (e && C(t))
    t.hasAttribute(o) || t.setAttribute(o, t.getAttribute("title") ?? ""), t.setAttribute("title", e);
  else if (t.hasAttribute(o)) {
    const n = t.getAttribute(o) ?? "";
    n ? t.setAttribute("title", n) : t.removeAttribute("title"), t.removeAttribute(o);
  }
}
const w = {
  mounted(t, r) {
    const e = { observer: null, text: r.value };
    t.__kxCut = e, typeof ResizeObserver < "u" && (e.observer = new ResizeObserver(() => i(t, e.text)), e.observer.observe(t)), i(t, e.text);
  },
  updated(t, r) {
    const e = t.__kxCut;
    e && (e.text = r.value), i(t, r.value);
  },
  unmounted(t) {
    t.__kxCut?.observer?.disconnect(), delete t.__kxCut;
  }
};
var b = {
  name: "TimesIcon",
  extends: s
};
function d(t) {
  return y(t) || v(t) || p(t) || m();
}
function m() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function p(t, r) {
  if (t) {
    if (typeof t == "string") return u(t, r);
    var e = {}.toString.call(t).slice(8, -1);
    return e === "Object" && t.constructor && (e = t.constructor.name), e === "Map" || e === "Set" ? Array.from(t) : e === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(e) ? u(t, r) : void 0;
  }
}
function v(t) {
  if (typeof Symbol < "u" && t[Symbol.iterator] != null || t["@@iterator"] != null) return Array.from(t);
}
function y(t) {
  if (Array.isArray(t)) return u(t);
}
function u(t, r) {
  (r == null || r > t.length) && (r = t.length);
  for (var e = 0, n = Array(r); e < r; e++) n[e] = t[e];
  return n;
}
function A(t, r, e, n, h, g) {
  return a(), l("svg", c({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, t.pti()), d(r[0] || (r[0] = [f("path", {
    d: "M8.01186 7.00933L12.27 2.75116C12.341 2.68501 12.398 2.60524 12.4375 2.51661C12.4769 2.42798 12.4982 2.3323 12.4999 2.23529C12.5016 2.13827 12.4838 2.0419 12.4474 1.95194C12.4111 1.86197 12.357 1.78024 12.2884 1.71163C12.2198 1.64302 12.138 1.58893 12.0481 1.55259C11.9581 1.51625 11.8617 1.4984 11.7647 1.50011C11.6677 1.50182 11.572 1.52306 11.4834 1.56255C11.3948 1.60204 11.315 1.65898 11.2488 1.72997L6.99067 5.98814L2.7325 1.72997C2.59553 1.60234 2.41437 1.53286 2.22718 1.53616C2.03999 1.53946 1.8614 1.61529 1.72901 1.74767C1.59663 1.88006 1.5208 2.05865 1.5175 2.24584C1.5142 2.43303 1.58368 2.61419 1.71131 2.75116L5.96948 7.00933L1.71131 11.2675C1.576 11.403 1.5 11.5866 1.5 11.7781C1.5 11.9696 1.576 12.1532 1.71131 12.2887C1.84679 12.424 2.03043 12.5 2.2219 12.5C2.41338 12.5 2.59702 12.424 2.7325 12.2887L6.99067 8.03052L11.2488 12.2887C11.3843 12.424 11.568 12.5 11.7594 12.5C11.9509 12.5 12.1346 12.424 12.27 12.2887C12.4053 12.1532 12.4813 11.9696 12.4813 11.7781C12.4813 11.5866 12.4053 11.403 12.27 11.2675L8.01186 7.00933Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
b.render = A;
export {
  b as s,
  w as v
};
//# sourceMappingURL=index-D3vZBPeH.js.map
