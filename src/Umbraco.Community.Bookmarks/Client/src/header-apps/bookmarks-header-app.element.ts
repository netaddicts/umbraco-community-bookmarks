import { html, css, customElement } from '@umbraco-cms/backoffice/external/lit';
import { UmbHeaderAppButtonElement } from '@umbraco-cms/backoffice/components';
import { umbOpenModal } from '@umbraco-cms/backoffice/modal';
import { BOOKMARKS_MODAL } from './bookmarks-modal.token.js';

const elementName = 'bookmarks-header-app';

@customElement(elementName)
export default class BookmarksHeaderAppElement extends UmbHeaderAppButtonElement {
  static override styles = [
    ...UmbHeaderAppButtonElement.styles ?? [],
    css`
      uui-button {
        font-size: 18px;
        --uui-button-background-color: var(--umb-header-app-button-background-color, transparent);
        --uui-button-background-color-hover: var(
          --umb-header-app-button-background-color-hover,
          var(--uui-color-emphasis)
        );
      }
    `,
  ];

  async #handleClick() {
    await umbOpenModal(this, BOOKMARKS_MODAL).catch(() => undefined);
  }

  override render() {
    return html`
      <uui-button
        @click=${this.#handleClick}
        .label=${this.localize.term('ucbBookmarks_headerAppLabel')}
        look="primary"
        compact
      >
        <uui-icon name="bookmarks-hearts"></uui-icon>
      </uui-button>
    `;
  }
}
