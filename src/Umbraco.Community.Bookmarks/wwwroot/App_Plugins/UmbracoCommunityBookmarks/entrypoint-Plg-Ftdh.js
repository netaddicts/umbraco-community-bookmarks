import { UmbContextBase as i } from "@umbraco-cms/backoffice/class-api";
import { UmbArrayState as n } from "@umbraco-cms/backoffice/observable-api";
import { B as m } from "./bookmark-context.token-DA7MY8R4.js";
import { B as y } from "./bundle.manifests-B17rwWiu.js";
class h extends i {
  constructor(t) {
    super(t, m), this.#t = new n([], (o) => o.id), this.bookmarks = this.#t.asObservable(), this.#o = new y(this), this.#e();
  }
  #o;
  #t;
  async #e() {
    const t = await this.#o.getAll();
    t && this.#t.setValue(t);
  }
  getBookmarkForItem(t, o) {
    return this.#t.getValue().find(
      (e) => e.contentKey === t && e.entityType === o
    );
  }
  async addBookmark(t, o) {
    const e = await this.#o.add(t, o);
    e && this.#t.appendOne(e);
  }
  async removeBookmark(t) {
    await this.#o.delete(t), this.#t.removeOne(t);
  }
  async reorderBookmarks(t) {
    if (!t.length) return;
    const o = t[0].entityType, a = this.#t.getValue().filter((r) => r.entityType !== o);
    this.#t.setValue([...t, ...a]), await this.#o.updateSortOrder(t.map((r) => r.id));
  }
  destroy() {
    this.#t.destroy(), super.destroy();
  }
}
const d = (s, t) => {
  new h(s);
}, u = (s, t) => {
};
export {
  d as onInit,
  u as onUnload
};
//# sourceMappingURL=entrypoint-Plg-Ftdh.js.map
