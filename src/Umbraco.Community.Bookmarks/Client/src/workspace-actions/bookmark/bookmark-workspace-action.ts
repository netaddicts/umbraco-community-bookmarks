import { UmbWorkspaceActionBase } from '@umbraco-cms/backoffice/workspace';
import { UmbObjectState } from '@umbraco-cms/backoffice/observable-api';
import { UMB_DOCUMENT_WORKSPACE_CONTEXT } from '@umbraco-cms/backoffice/document';
import { UMB_MEDIA_WORKSPACE_CONTEXT } from '@umbraco-cms/backoffice/media';
import { BOOKMARK_CONTEXT } from '../../bookmarks/bookmark-context.token.js';
import type { BookmarkContext } from '../../bookmarks/bookmark-context.js';
import { UMB_NOTIFICATION_CONTEXT } from '@umbraco-cms/backoffice/notification';
import type { UmbNotificationContext } from '@umbraco-cms/backoffice/notification';
import { UmbLocalizationController } from '@umbraco-cms/backoffice/localization-api';

export class BookmarkWorkspaceAction extends UmbWorkspaceActionBase {
  readonly #localize = new UmbLocalizationController(this);
  readonly #isBookmarked = new UmbObjectState<boolean>(false);
  readonly isBookmarked = this.#isBookmarked.asObservable();

  #contentKey?: string;
  #entityType?: string;
  #itemName?: string;
  #bookmarkContext?: BookmarkContext;
  #notificationContext?: UmbNotificationContext;

  readonly #_docCtx = this.consumeContext(UMB_DOCUMENT_WORKSPACE_CONTEXT, (ctx) => {
    if (!ctx) return;
    this.#entityType = 'document';
    this.observe(ctx.unique, (unique) => {
      this.#contentKey = unique ?? undefined;
      this.#updateIsBookmarked();
    });
    this.observe(ctx.name(), (name) => {
      this.#itemName = name ?? undefined;
    });
  });

  readonly #_mediaCtx = this.consumeContext(UMB_MEDIA_WORKSPACE_CONTEXT, (ctx) => {
    if (!ctx) return;
    this.#entityType = 'media';
    this.observe(ctx.unique, (unique) => {
      this.#contentKey = unique ?? undefined;
      this.#updateIsBookmarked();
    });
    this.observe(ctx.name(), (name) => {
      this.#itemName = name ?? undefined;
    });
  });

  readonly #_bookmarkCtx = this.consumeContext(BOOKMARK_CONTEXT, (ctx) => {
    if (!ctx) return;
    this.#bookmarkContext = ctx as BookmarkContext;
    this.observe(ctx.bookmarks, () => {
      this.#updateIsBookmarked();
    });
  });

  readonly #_notificationCtx = this.consumeContext(UMB_NOTIFICATION_CONTEXT, (ctx) => {
    this.#notificationContext = ctx;
  });

  #updateIsBookmarked() {
    if (!this.#bookmarkContext || !this.#contentKey || !this.#entityType) {
      this.#isBookmarked.setValue(false);
      return;
    }
    const bookmark = this.#bookmarkContext.getBookmarkForItem(this.#contentKey, this.#entityType);
    this.#isBookmarked.setValue(bookmark !== undefined);
  }

  override async execute() {
    if (!this.#bookmarkContext || !this.#contentKey || !this.#entityType) return;
    await this.#bookmarkContext.addBookmark(this.#contentKey, this.#entityType);
    this.#notificationContext?.peek('positive', {
      data: {
        headline: this.#localize.term('ucbBookmarks_notificationHeadline'),
        message: this.#localize.term('ucbBookmarks_notificationMessage', this.#itemName ?? 'This item'),
      },
    });
  }

  override destroy() {
    this.#_docCtx.destroy();
    this.#_mediaCtx.destroy();
    this.#_bookmarkCtx.destroy();
    this.#_notificationCtx.destroy();
    this.#isBookmarked.destroy();
    super.destroy();
  }
}

export { BookmarkWorkspaceAction as api };

