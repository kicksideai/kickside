import { s as n } from "./index-B-DKLdju.js";
import { documentLinkSchemes as s, approvedDocumentHref as m } from "./links-7T67xoOU.js";
function d(o) {
  return n(o, {
    allowedAttributes: {
      "*": ["id"],
      a: ["href", "name"],
      td: ["colspan", "rowspan"],
      th: ["colspan", "rowspan", "scope"],
      ol: ["start"]
    },
    allowedSchemes: s,
    transformTags: {
      a: (r, { href: a, ...e }) => {
        const t = m(a);
        return { tagName: r, attribs: t ? { ...e, href: t } : e };
      }
    }
  });
}
export {
  d as sanitizeEmbeddedDocumentHtml
};
//# sourceMappingURL=embedded-html-CxqlWidM.js.map
