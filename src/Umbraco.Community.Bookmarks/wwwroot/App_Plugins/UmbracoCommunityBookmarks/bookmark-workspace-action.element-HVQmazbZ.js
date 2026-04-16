import { LitElement as b, nothing as f, html as v, css as B, state as y, property as C, customElement as w } from "@umbraco-cms/backoffice/external/lit";
import { UmbElementMixin as E } from "@umbraco-cms/backoffice/element-api";
import { UmbShortcutController as z } from "@umbraco-cms/backoffice/shortcut";
var O = Object.defineProperty, W = Object.getOwnPropertyDescriptor, u = (e) => {
  throw TypeError(e);
}, h = (e, t, a, i) => {
  for (var o = i > 1 ? void 0 : i ? W(t, a) : t, n = e.length - 1, l; n >= 0; n--)
    (l = e[n]) && (o = (i ? l(t, a, o) : l(o)) || o);
  return i && o && O(t, a, o), o;
}, _ = (e, t, a) => t.has(e) || u("Cannot " + a), k = (e, t, a) => (_(e, t, "read from private field"), a ? a.call(e) : t.get(e)), d = (e, t, a) => t.has(e) ? u("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, a), p = (e, t, a) => (_(e, t, "access private method"), a), r, c, m;
const x = "bookmark-workspace-action";
let s = class extends E(b) {
  constructor() {
    super(...arguments), d(this, c), this._isBookmarked = !1, d(this, r, new z(this));
  }
  set api(e) {
    this._api = e, e && this.observe(e.isBookmarked, (t) => {
      this._isBookmarked = t ?? !1;
    });
  }
  get api() {
    return this._api;
  }
  connectedCallback() {
    super.connectedCallback(), k(this, r).addOne({
      key: "b",
      modifier: !0,
      shift: !0,
      label: this.localize.term("ucbBookmarks_addBookmarkLabel"),
      action: () => p(this, c, m).call(this)
    }), k(this, r).activate();
  }
  disconnectedCallback() {
    super.disconnectedCallback(), k(this, r).deactivate();
  }
  render() {
    if (this._isBookmarked) return f;
    const e = this.localize.term("ucbBookmarks_addBookmarkLabel"), t = this.localize.term("ucbBookmarks_shortcutHint");
    return v`
      <uui-button
        look="secondary"
        .label=${e}
        title="${e} (${t})"
        @click=${p(this, c, m)}>
        <umb-icon name="bookmarks-hearts"></umb-icon>
        <umb-localize key="ucbBookmarks_addBookmarkLabel">Add bookmark</umb-localize>
      </uui-button>
    `;
  }
};
r = /* @__PURE__ */ new WeakMap();
c = /* @__PURE__ */ new WeakSet();
m = function() {
  this._isBookmarked || this._api?.execute();
};
s.styles = B`
    :host {
      display: contents;
    }
  `;
h([
  y()
], s.prototype, "_isBookmarked", 2);
h([
  C({ attribute: !1 })
], s.prototype, "api", 1);
s = h([
  w(x)
], s);
export {
  s as default
};
//# sourceMappingURL=bookmark-workspace-action.element-HVQmazbZ.js.map
