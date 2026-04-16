import { LitElement, html, css, customElement, property, state, nothing } from '@umbraco-cms/backoffice/external/lit';
import { UmbElementMixin } from '@umbraco-cms/backoffice/element-api';
import { UmbShortcutController } from '@umbraco-cms/backoffice/shortcut';
import type { BookmarkWorkspaceAction } from './bookmark-workspace-action.js';

const elementName = 'bookmark-workspace-action';

@customElement(elementName)
export default class UcbBookmarkWorkspaceActionElement extends UmbElementMixin(LitElement) {
  static override styles = css`
    :host {
      display: contents;
    }
  `;

  @state() private _isBookmarked = false;

  readonly #shortcut = new UmbShortcutController(this);

  private _api?: BookmarkWorkspaceAction;

  @property({ attribute: false })
  set api(value: BookmarkWorkspaceAction | undefined) {
    this._api = value;
    if (value) {
      this.observe(value.isBookmarked, (isBookmarked) => {
        this._isBookmarked = isBookmarked ?? false;
      });
    }
  }
  get api() {
    return this._api;
  }

  override connectedCallback() {
    super.connectedCallback();
    this.#shortcut.addOne({
      key: 'b',
      modifier: true,
      shift: true,
      label: this.localize.term('ucbBookmarks_addBookmarkLabel'),
      action: () => this.#onClick(),
    });
    this.#shortcut.activate();
  }

  override disconnectedCallback() {
    super.disconnectedCallback();
    this.#shortcut.deactivate();
  }

  #onClick() {
    if (this._isBookmarked) return;
    this._api?.execute();
  }

  override render() {
    if (this._isBookmarked) return nothing;
    const label = this.localize.term('ucbBookmarks_addBookmarkLabel');
    const hint = this.localize.term('ucbBookmarks_shortcutHint');
    return html`
      <uui-button
        look="secondary"
        .label=${label}
        title="${label} (${hint})"
        @click=${this.#onClick}>
        <umb-icon name="bookmarks-hearts"></umb-icon>
        <umb-localize key="ucbBookmarks_addBookmarkLabel">Add bookmark</umb-localize>
      </uui-button>
    `;
  }
}
