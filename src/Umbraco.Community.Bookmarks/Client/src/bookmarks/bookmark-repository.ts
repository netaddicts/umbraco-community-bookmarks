import { UmbControllerBase } from '@umbraco-cms/backoffice/class-api';
import type { UmbControllerHost } from '@umbraco-cms/backoffice/controller-api';
import { BookmarkDataSource } from './bookmark-data-source.js';

export class BookmarkRepository extends UmbControllerBase {
  readonly #dataSource: BookmarkDataSource;

  constructor(host: UmbControllerHost) {
    super(host);
    this.#dataSource = new BookmarkDataSource(this);
  }

  async getAll() {
    return await this.#dataSource.getAll();
  }

  async add(contentKey: string, entityType: string) {
    return await this.#dataSource.add(contentKey, entityType);
  }

  async delete(id: string) {
    await this.#dataSource.delete(id);
  }

  async updateSortOrder(orderedIds: string[]) {
    await this.#dataSource.updateSortOrder(orderedIds);
  }
}