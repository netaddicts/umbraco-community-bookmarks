import { UmbWorkspaceActionBase as s } from "@umbraco-cms/backoffice/workspace";
import { UmbObjectState as e } from "@umbraco-cms/backoffice/observable-api";
import { UMB_DOCUMENT_WORKSPACE_CONTEXT as o } from "@umbraco-cms/backoffice/document";
import { UMB_MEDIA_WORKSPACE_CONTEXT as r } from "@umbraco-cms/backoffice/media";
import { B as h } from "./bookmark-context.token-DA7MY8R4.js";
import { UMB_NOTIFICATION_CONTEXT as a } from "@umbraco-cms/backoffice/notification";
import { UmbLocalizationController as m } from "@umbraco-cms/backoffice/localization-api";
class p extends s {
  constructor() {
    super(...arguments), this.#o = new m(this), this.#s = new e(!1), this.isBookmarked = this.#s.asObservable(), this.#m = this.consumeContext(o, (t) => {
      t && (this.#i = "document", this.observe(t.unique, (i) => {
        this.#t = i ?? void 0, this.#h();
      }), this.observe(t.name(), (i) => {
        this.#r = i ?? void 0;
      }));
    }), this.#n = this.consumeContext(r, (t) => {
      t && (this.#i = "media", this.observe(t.unique, (i) => {
        this.#t = i ?? void 0, this.#h();
      }), this.observe(t.name(), (i) => {
        this.#r = i ?? void 0;
      }));
    }), this.#k = this.consumeContext(h, (t) => {
      t && (this.#e = t, this.observe(t.bookmarks, () => {
        this.#h();
      }));
    }), this.#d = this.consumeContext(a, (t) => {
      this.#a = t;
    });
  }
  #o;
  #s;
  #t;
  #i;
  #r;
  #e;
  #a;
  #m;
  #n;
  #k;
  #d;
  #h() {
    if (!this.#e || !this.#t || !this.#i) {
      this.#s.setValue(!1);
      return;
    }
    const t = this.#e.getBookmarkForItem(this.#t, this.#i);
    this.#s.setValue(t !== void 0);
  }
  async execute() {
    !this.#e || !this.#t || !this.#i || (await this.#e.addBookmark(this.#t, this.#i), this.#a?.peek("positive", {
      data: {
        headline: this.#o.term("ucbBookmarks_notificationHeadline"),
        message: this.#o.term("ucbBookmarks_notificationMessage", this.#r ?? "This item")
      }
    }));
  }
  destroy() {
    this.#m.destroy(), this.#n.destroy(), this.#k.destroy(), this.#d.destroy(), this.#s.destroy(), super.destroy();
  }
}
export {
  p as BookmarkWorkspaceAction,
  p as api
};
//# sourceMappingURL=bookmark-workspace-action-C57Vych7.js.map
