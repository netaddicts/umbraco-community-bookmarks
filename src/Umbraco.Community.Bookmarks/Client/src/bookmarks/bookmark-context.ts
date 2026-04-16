import { UmbContextBase } from '@umbraco-cms/backoffice/class-api';
import { UmbArrayState } from '@umbraco-cms/backoffice/observable-api';
import type { UmbControllerHost } from '@umbraco-cms/backoffice/controller-api';
import type { BookmarkResponseModel } from '../api/index.js';
import { BOOKMARK_CONTEXT } from './bookmark-context.token.js';
import { BookmarkRepository } from './bookmark-repository.js';

export class BookmarkContext extends UmbContextBase {
  readonly #repository: BookmarkRepository;
  readonly #bookmarks = new UmbArrayState<BookmarkResponseModel>([], (item) => item.id);

  readonly bookmarks = this.#bookmarks.asObservable();

  constructor(host: UmbControllerHost) {
    super(host, BOOKMARK_CONTEXT);
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    this.#repository = new BookmarkRepository(this as any);
    this.#loadBookmarks();
  }

  async #loadBookmarks() {
    const data = await this.#repository.getAll();
    if (data) {
      this.#bookmarks.setValue(data);
    }
  }

  getBookmarkForItem(contentKey: string, entityType: string): BookmarkResponseModel | undefined {
    return this.#bookmarks.getValue().find(
      (b) => b.contentKey === contentKey && b.entityType === entityType,
    );
  }

  async addBookmark(contentKey: string, entityType: string) {
    const newBookmark = await this.#repository.add(contentKey, entityType);
    if (newBookmark) {
      this.#bookmarks.appendOne(newBookmark);
    }
  }

  async removeBookmark(id: string) {
    await this.#repository.delete(id);
    this.#bookmarks.removeOne(id);
  }

  async reorderBookmarks(reorderedItems: BookmarkResponseModel[]) {
    if (!reorderedItems.length) return;
    const entityType = reorderedItems[0].entityType;
    const current = this.#bookmarks.getValue();
    const others = current.filter((b) => b.entityType !== entityType);
    this.#bookmarks.setValue([...reorderedItems, ...others]);
    await this.#repository.updateSortOrder(reorderedItems.map((b) => b.id));
  }

  destroy() {
    this.#bookmarks.destroy();
    super.destroy();
  }
}