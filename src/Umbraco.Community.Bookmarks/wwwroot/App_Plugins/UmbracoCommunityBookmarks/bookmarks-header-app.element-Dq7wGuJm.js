import { html as l, css as d, customElement as h } from "@umbraco-cms/backoffice/external/lit";
import { UmbHeaderAppButtonElement as m } from "@umbraco-cms/backoffice/components";
import { UmbModalToken as k, umbOpenModal as b } from "@umbraco-cms/backoffice/modal";
const v = new k("Umbraco.Community.Bookmarks.BookmarksModal", {
  modal: {
    type: "sidebar",
    size: "medium"
  }
});
var _ = Object.getOwnPropertyDescriptor, i = (e) => {
  throw TypeError(e);
}, f = (e, a, o, u) => {
  for (var r = u > 1 ? void 0 : u ? _(a, o) : a, t = e.length - 1, c; t >= 0; t--)
    (c = e[t]) && (r = c(r) || r);
  return r;
}, y = (e, a, o) => a.has(e) || i("Cannot " + o), g = (e, a, o) => a.has(e) ? i("Cannot add the same private member more than once") : a instanceof WeakSet ? a.add(e) : a.set(e, o), A = (e, a, o) => (y(e, a, "access private method"), o), n, p;
const B = "bookmarks-header-app";
let s = class extends m {
  constructor() {
    super(...arguments), g(this, n);
  }
  render() {
    return l`
      <uui-button
        @click=${A(this, n, p)}
        .label=${this.localize.term("ucbBookmarks_headerAppLabel")}
        look="primary"
        compact
      >
        <uui-icon name="bookmarks-hearts"></uui-icon>
      </uui-button>
    `;
  }
};
n = /* @__PURE__ */ new WeakSet();
p = async function() {
  await b(this, v).catch(() => {
  });
};
s.styles = [
  ...m.styles ?? [],
  d`
      uui-button {
        font-size: 18px;
        --uui-button-background-color: var(--umb-header-app-button-background-color, transparent);
        --uui-button-background-color-hover: var(
          --umb-header-app-button-background-color-hover,
          var(--uui-color-emphasis)
        );
      }
    `
];
s = f([
  h(B)
], s);
export {
  s as default
};
//# sourceMappingURL=bookmarks-header-app.element-Dq7wGuJm.js.map
