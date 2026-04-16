import { LitElement, html, css, customElement, state, nothing, repeat } from '@umbraco-cms/backoffice/external/lit';
import { UmbElementMixin } from '@umbraco-cms/backoffice/element-api';
import { UMB_MODAL_CONTEXT, umbConfirmModal } from '@umbraco-cms/backoffice/modal';
import type { UmbModalContext } from '@umbraco-cms/backoffice/modal';
import { BOOKMARK_CONTEXT } from '../bookmarks/bookmark-context.token.js';
import type { BookmarkContext } from '../bookmarks/bookmark-context.js';
import type { BookmarkResponseModel } from '../api/index.js';
import { UmbSorterController } from '@umbraco-cms/backoffice/sorter';

const elementName = 'bookmarks-modal';

@customElement(elementName)
export default class BookmarksModalElement extends UmbElementMixin(LitElement) {
  static override styles = css`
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

  @state() private _contentBookmarks: BookmarkResponseModel[] = [];
  @state() private _mediaBookmarks: BookmarkResponseModel[] = [];
  @state() private _searchInput = '';
  @state() private _activeFilter = '';

  #bookmarkContext?: BookmarkContext;
  #modalContext?: UmbModalContext;

  readonly #contentSorter = new UmbSorterController<BookmarkResponseModel, HTMLElement>(this, {
    identifier: 'ucb-content-bookmark-sorter',
    itemSelector: '.sortable-item',
    containerSelector: '.content-sortable-container',
    getUniqueOfElement: (el) => el.getAttribute('data-id') ?? '',
    getUniqueOfModel: (item) => item.id,
    onChange: ({ model }) => {
      this._contentBookmarks = [...model];
      this.#bookmarkContext?.reorderBookmarks(this._contentBookmarks);
    },
  });

  readonly #mediaSorter = new UmbSorterController<BookmarkResponseModel, HTMLElement>(this, {
    identifier: 'ucb-media-bookmark-sorter',
    itemSelector: '.sortable-item',
    containerSelector: '.media-sortable-container',
    getUniqueOfElement: (el) => el.getAttribute('data-id') ?? '',
    getUniqueOfModel: (item) => item.id,
    onChange: ({ model }) => {
      this._mediaBookmarks = [...model];
      this.#bookmarkContext?.reorderBookmarks(this._mediaBookmarks);
    },
  });

  readonly #_modalCtx = this.consumeContext(UMB_MODAL_CONTEXT, (ctx) => {
    this.#modalContext = ctx;
  });

  readonly #_bookmarkCtx = this.consumeContext(BOOKMARK_CONTEXT, (ctx) => {
    if (!ctx) return;
    this.#bookmarkContext = ctx as BookmarkContext;
    this.observe(this.#bookmarkContext.bookmarks, (bookmarks) => {
      const all = bookmarks ?? [];
      this._contentBookmarks = all.filter((b) => b.entityType !== 'media');
      this._mediaBookmarks = all.filter((b) => b.entityType === 'media');
      this.#contentSorter.setModel(this._contentBookmarks);
      this.#mediaSorter.setModel(this._mediaBookmarks);
    });
  });

  #applyFilter() {
    this._activeFilter = this._searchInput.trim().toLowerCase();
  }

  #resetFilter() {
    this._searchInput = '';
    this._activeFilter = '';
  }

  #filteredList(bookmarks: BookmarkResponseModel[]) {
    if (!this._activeFilter) return bookmarks;
    return bookmarks.filter(
      (b) =>
        (b.itemName ?? '').toLowerCase().includes(this._activeFilter) ||
        (b.itemPath ?? '').toLowerCase().includes(this._activeFilter),
    );
  }

  #handleOpen(bookmark: BookmarkResponseModel) {
    const url = bookmark.entityType === 'media'
      ? `/umbraco/section/media/workspace/media/edit/${bookmark.contentKey}`
      : `/umbraco/section/content/workspace/document/edit/${bookmark.contentKey}/invariant`;

    this.#modalContext?.reject();
    history.pushState(null, '', url);
    window.dispatchEvent(new PopStateEvent('popstate'));
  }

  async #handleDelete(event: Event, bookmark: BookmarkResponseModel) {
    event.stopPropagation();
    try {
      await umbConfirmModal(this, {
        headline: this.localize.term('ucbBookmarks_removeBookmarkHeadline'),
        content: this.localize.term('ucbBookmarks_removeBookmarkMessage', bookmark.itemName || 'this item'),
        color: 'danger',
        confirmLabel: this.localize.term('ucbBookmarks_removeBookmarkConfirm'),
      });
      await this.#bookmarkContext?.removeBookmark(bookmark.id);
    } catch {
      // User cancelled — do nothing
    }
  }

  #renderSection(label: string, bookmarks: BookmarkResponseModel[], containerClass: string) {
    const isFiltering = !!this._activeFilter;
    const displayed = this.#filteredList(bookmarks);
    if (!displayed.length) return nothing;
    return html`
      <div class="section-header">${label}</div>
      <div class=${isFiltering ? '' : containerClass}>
        ${repeat(displayed, (b) => b.id, (b) => html`
          <uui-ref-node
            class=${isFiltering ? '' : 'sortable-item'}
            data-id=${b.id}
            name=${b.itemName || 'Unnamed item'}
            detail=${b.itemPath || ''}
            @open=${() => this.#handleOpen(b)}>
            <div slot="icon" style="display:contents">
              ${isFiltering ? nothing : html`
                <div class="drag-handle">
                  <uui-icon name="icon-navigation"></uui-icon>
                </div>
              `}
              <umb-icon name=${b.itemIcon || (b.entityType === 'media' ? 'icon-picture' : 'icon-document')}></umb-icon>
            </div>
            <uui-action-bar slot="actions">
              <uui-button
                .label=${this.localize.term('ucbBookmarks_deleteButton')}
                look="secondary"
                color="danger"
                @click=${(e: Event) => this.#handleDelete(e, b)}>
                <uui-icon name="icon-trash"></uui-icon>
              </uui-button>
            </uui-action-bar>
          </uui-ref-node>
        `)}
      </div>
    `;
  }

  override render() {
    const hasBookmarks = this._contentBookmarks.length > 0 || this._mediaBookmarks.length > 0;
    const hasFilterResults =
      this.#filteredList(this._contentBookmarks).length > 0 ||
      this.#filteredList(this._mediaBookmarks).length > 0;

    return html`
      <umb-body-layout>
        <div slot="header" style="display:flex;align-items:center;gap:var(--uui-size-space-3);font-size:1.1em;font-weight:bold">
          <uui-icon name="bookmarks-hearts"></uui-icon>
          My Bookmarks
        </div>
        ${hasBookmarks
          ? html`
            <div class="bookmark-list">
              <div class="search-bar">
                <uui-input
                  .placeholder=${this.localize.term('ucbBookmarks_searchPlaceholder')}
                  .value=${this._searchInput}
                  @input=${(e: InputEvent) => { this._searchInput = (e.target as HTMLInputElement).value; }}
                  @keydown=${(e: KeyboardEvent) => { if (e.key === 'Enter') this.#applyFilter(); }}></uui-input>
                <uui-button .label=${this.localize.term('ucbBookmarks_searchButton')} look="secondary" @click=${this.#applyFilter}>
                  <uui-icon name="icon-search"></uui-icon>
                </uui-button>
                ${this._activeFilter
                  ? html`<uui-button .label=${this.localize.term('ucbBookmarks_resetButton')} look="secondary" @click=${this.#resetFilter}>
                      <uui-icon name="icon-delete"></uui-icon>
                    </uui-button>`
                  : nothing}
              </div>
              ${hasFilterResults
                ? html`
                  ${this.#renderSection(this.localize.term('ucbBookmarks_sectionContent'), this._contentBookmarks, 'sortable-container content-sortable-container')}
                  ${this.#renderSection(this.localize.term('ucbBookmarks_sectionMedia'), this._mediaBookmarks, 'sortable-container media-sortable-container')}
                `
                : html`
                  <div class="empty-state">
                    <uui-icon name="icon-search" style="font-size: 2rem;"></uui-icon>
                    <p>${this.localize.term('ucbBookmarks_noResultsHeadline', this._activeFilter)}</p>
                    <p><umb-localize key="ucbBookmarks_noResultsHint">Try a different search term.</umb-localize></p>
                  </div>
                `}
            </div>
          `
          : html`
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

        <uui-button slot="actions" .label=${this.localize.term('ucbBookmarks_closeButton')} @click=${() => this.#modalContext?.reject()}>
          <umb-localize key="ucbBookmarks_closeButton">Close</umb-localize>
        </uui-button>
      </umb-body-layout>
    `;
  }

  override destroy() {
    this.#_modalCtx.destroy();
    this.#_bookmarkCtx.destroy();
    this.#contentSorter.destroy();
    this.#mediaSorter.destroy();
    super.destroy();
  }
}
