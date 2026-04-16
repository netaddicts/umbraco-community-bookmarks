import { LitElement as S, nothing as y, html as c, repeat as T, css as U, state as b, customElement as P } from "@umbraco-cms/backoffice/external/lit";
import { UmbElementMixin as L } from "@umbraco-cms/backoffice/element-api";
import { UMB_MODAL_CONTEXT as W, umbConfirmModal as I } from "@umbraco-cms/backoffice/modal";
import { B as N } from "./bookmark-context.token-DA7MY8R4.js";
import { UmbSorterController as $ } from "@umbraco-cms/backoffice/sorter";
var A = Object.defineProperty, q = Object.getOwnPropertyDescriptor, C = (e) => {
  throw TypeError(e);
}, p = (e, t, i, o) => {
  for (var n = o > 1 ? void 0 : o ? q(t, i) : t, a = e.length - 1, h; a >= 0; a--)
    (h = e[a]) && (n = (o ? h(t, i, n) : h(n)) || n);
  return o && n && A(t, i, n), n;
}, x = (e, t, i) => t.has(e) || C("Cannot " + i), r = (e, t, i) => (x(e, t, "read from private field"), t.get(e)), u = (e, t, i) => t.has(e) ? C("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, i), M = (e, t, i, o) => (x(e, t, "write to private field"), t.set(e, i), i), l = (e, t, i) => (x(e, t, "access private method"), i), m, k, v, _, g, B, s, z, E, f, F, O, w;
const D = "bookmarks-modal";
let d = class extends L(S) {
  constructor() {
    super(...arguments), u(this, s), this._contentBookmarks = [], this._mediaBookmarks = [], this._searchInput = "", this._activeFilter = "", u(this, m), u(this, k), u(this, v, new $(this, {
      identifier: "ucb-content-bookmark-sorter",
      itemSelector: ".sortable-item",
      containerSelector: ".content-sortable-container",
      getUniqueOfElement: (e) => e.getAttribute("data-id") ?? "",
      getUniqueOfModel: (e) => e.id,
      onChange: ({ model: e }) => {
        this._contentBookmarks = [...e], r(this, m)?.reorderBookmarks(this._contentBookmarks);
      }
    })), u(this, _, new $(this, {
      identifier: "ucb-media-bookmark-sorter",
      itemSelector: ".sortable-item",
      containerSelector: ".media-sortable-container",
      getUniqueOfElement: (e) => e.getAttribute("data-id") ?? "",
      getUniqueOfModel: (e) => e.id,
      onChange: ({ model: e }) => {
        this._mediaBookmarks = [...e], r(this, m)?.reorderBookmarks(this._mediaBookmarks);
      }
    })), u(this, g, this.consumeContext(W, (e) => {
      M(this, k, e);
    })), u(this, B, this.consumeContext(N, (e) => {
      e && (M(this, m, e), this.observe(r(this, m).bookmarks, (t) => {
        const i = t ?? [];
        this._contentBookmarks = i.filter((o) => o.entityType !== "media"), this._mediaBookmarks = i.filter((o) => o.entityType === "media"), r(this, v).setModel(this._contentBookmarks), r(this, _).setModel(this._mediaBookmarks);
      }));
    }));
  }
  render() {
    const e = this._contentBookmarks.length > 0 || this._mediaBookmarks.length > 0, t = l(this, s, f).call(this, this._contentBookmarks).length > 0 || l(this, s, f).call(this, this._mediaBookmarks).length > 0;
    return c`
      <umb-body-layout>
        <div slot="header" style="display:flex;align-items:center;gap:var(--uui-size-space-3);font-size:1.1em;font-weight:bold">
          <uui-icon name="bookmarks-hearts"></uui-icon>
          My Bookmarks
        </div>
        ${e ? c`
            <div class="bookmark-list">
              <div class="search-bar">
                <uui-input
                  .placeholder=${this.localize.term("ucbBookmarks_searchPlaceholder")}
                  .value=${this._searchInput}
                  @input=${(i) => {
      this._searchInput = i.target.value;
    }}
                  @keydown=${(i) => {
      i.key === "Enter" && l(this, s, z).call(this);
    }}></uui-input>
                <uui-button .label=${this.localize.term("ucbBookmarks_searchButton")} look="secondary" @click=${l(this, s, z)}>
                  <uui-icon name="icon-search"></uui-icon>
                </uui-button>
                ${this._activeFilter ? c`<uui-button .label=${this.localize.term("ucbBookmarks_resetButton")} look="secondary" @click=${l(this, s, E)}>
                      <uui-icon name="icon-delete"></uui-icon>
                    </uui-button>` : y}
              </div>
              ${t ? c`
                  ${l(this, s, w).call(this, this.localize.term("ucbBookmarks_sectionContent"), this._contentBookmarks, "sortable-container content-sortable-container")}
                  ${l(this, s, w).call(this, this.localize.term("ucbBookmarks_sectionMedia"), this._mediaBookmarks, "sortable-container media-sortable-container")}
                ` : c`
                  <div class="empty-state">
                    <uui-icon name="icon-search" style="font-size: 2rem;"></uui-icon>
                    <p>${this.localize.term("ucbBookmarks_noResultsHeadline", this._activeFilter)}</p>
                    <p><umb-localize key="ucbBookmarks_noResultsHint">Try a different search term.</umb-localize></p>
                  </div>
                `}
            </div>
          ` : c`
            <div class="empty-state">
              <uui-icon name="bookmarks-hearts" style="font-size: 2.5rem;"></uui-icon>
              <p><umb-localize key="ucbBookmarks_emptyStateMessage">No bookmarks yet. Use the heart button in the editor footer to bookmark items.</umb-localize></p>
            </div>
          `}

        <small slot="footer-info" class="footer-credit">
          Made with
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#e42712" style="width:1.5em;height:1.5em;flex-shrink:0">
            <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5"/>
          </svg>
          by the Umbraco Community
        </small>

        <uui-button slot="actions" .label=${this.localize.term("ucbBookmarks_closeButton")} @click=${() => r(this, k)?.reject()}>
          <umb-localize key="ucbBookmarks_closeButton">Close</umb-localize>
        </uui-button>
      </umb-body-layout>
    `;
  }
  destroy() {
    r(this, g).destroy(), r(this, B).destroy(), r(this, v).destroy(), r(this, _).destroy(), super.destroy();
  }
};
m = /* @__PURE__ */ new WeakMap();
k = /* @__PURE__ */ new WeakMap();
v = /* @__PURE__ */ new WeakMap();
_ = /* @__PURE__ */ new WeakMap();
g = /* @__PURE__ */ new WeakMap();
B = /* @__PURE__ */ new WeakMap();
s = /* @__PURE__ */ new WeakSet();
z = function() {
  this._activeFilter = this._searchInput.trim().toLowerCase();
};
E = function() {
  this._searchInput = "", this._activeFilter = "";
};
f = function(e) {
  return this._activeFilter ? e.filter(
    (t) => (t.itemName ?? "").toLowerCase().includes(this._activeFilter) || (t.itemPath ?? "").toLowerCase().includes(this._activeFilter)
  ) : e;
};
F = function(e) {
  const t = e.entityType === "media" ? `/umbraco/section/media/workspace/media/edit/${e.contentKey}` : `/umbraco/section/content/workspace/document/edit/${e.contentKey}/invariant`;
  r(this, k)?.reject(), history.pushState(null, "", t), window.dispatchEvent(new PopStateEvent("popstate"));
};
O = async function(e, t) {
  e.stopPropagation();
  try {
    await I(this, {
      headline: this.localize.term("ucbBookmarks_removeBookmarkHeadline"),
      content: this.localize.term("ucbBookmarks_removeBookmarkMessage", t.itemName || "this item"),
      color: "danger",
      confirmLabel: this.localize.term("ucbBookmarks_removeBookmarkConfirm")
    }), await r(this, m)?.removeBookmark(t.id);
  } catch {
  }
};
w = function(e, t, i) {
  const o = !!this._activeFilter, n = l(this, s, f).call(this, t);
  return n.length ? c`
      <div class="section-header">${e}</div>
      <div class=${o ? "" : i}>
        ${T(n, (a) => a.id, (a) => c`
          <uui-ref-node
            class=${o ? "" : "sortable-item"}
            data-id=${a.id}
            name=${a.itemName || "Unnamed item"}
            detail=${a.itemPath || ""}
            @open=${() => l(this, s, F).call(this, a)}>
            <div slot="icon" style="display:contents">
              ${o ? y : c`
                <div class="drag-handle">
                  <uui-icon name="icon-navigation"></uui-icon>
                </div>
              `}
              <umb-icon name=${a.itemIcon || (a.entityType === "media" ? "icon-picture" : "icon-document")}></umb-icon>
            </div>
            <uui-action-bar slot="actions">
              <uui-button
                .label=${this.localize.term("ucbBookmarks_deleteButton")}
                look="secondary"
                color="danger"
                @click=${(h) => l(this, s, O).call(this, h, a)}>
                <uui-icon name="icon-trash"></uui-icon>
              </uui-button>
            </uui-action-bar>
          </uui-ref-node>
        `)}
      </div>
    ` : y;
};
d.styles = U`
    :host {
      display: flex;
      flex-direction: column;
      height: 100%;
    }

    .bookmark-list {
      display: flex;
      flex-direction: column;
    }

    .search-bar {
      display: flex;
      gap: var(--uui-size-space-3);
      padding: var(--uui-size-space-4) var(--uui-size-space-5);
      border-bottom: 1px solid var(--uui-color-border);
      background: var(--uui-color-surface);
    }

    .search-bar uui-input {
      flex: 1;
    }

    uui-ref-node {
      border-bottom: 1px solid var(--uui-color-border);
      cursor: pointer;
    }

    uui-ref-node:last-child {
      border-bottom: none;
    }

    .section-header {
      padding: var(--uui-size-space-3) var(--uui-size-space-5);
      font-size: var(--uui-type-small-size);
      font-weight: 600;
      color: var(--uui-color-text-alt);
      text-transform: uppercase;
      letter-spacing: 0.05em;
      background: var(--uui-color-surface-alt);
      border-bottom: 1px solid var(--uui-color-border);
    }

    .drag-handle {
      display: flex;
      align-items: center;
      padding: 0 var(--uui-size-space-3);
      color: var(--uui-color-border-emphasis);
      cursor: grab;
    }

    .drag-handle:active {
      cursor: grabbing;
    }

    .sortable-container {
      display: flex;
      flex-direction: column;
    }

    .empty-state {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: var(--uui-size-space-8);
      color: var(--uui-color-text-alt);
      text-align: center;
      gap: var(--uui-size-space-3);
    }

    .empty-state p {
      margin: 0;
    }

    .footer-credit {
      display: flex;
      align-items: center;
      gap: var(--uui-size-space-2);
      padding-left: var(--uui-size-layout-1);
      font-size: var(--uui-type-small-size);
      color: var(--uui-color-text-alt);
      font-style: italic;
    }
  `;
p([
  b()
], d.prototype, "_contentBookmarks", 2);
p([
  b()
], d.prototype, "_mediaBookmarks", 2);
p([
  b()
], d.prototype, "_searchInput", 2);
p([
  b()
], d.prototype, "_activeFilter", 2);
d = p([
  P(D)
], d);
export {
  d as default
};
//# sourceMappingURL=bookmarks-modal.element-VfM8xqOh.js.map
