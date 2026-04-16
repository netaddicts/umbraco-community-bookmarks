import { UmbControllerBase } from '@umbraco-cms/backoffice/class-api';
import type { UmbControllerHost } from '@umbraco-cms/backoffice/controller-api';
import { UmbracoCommunityBookmarksService } from '../api/index.js';

export class BookmarkDataSource extends UmbControllerBase {
  constructor(host: UmbControllerHost) {
    super(host);
  }

  async getAll() {
    const response = await UmbracoCommunityBookmarksService.getAll();
    return response.data ?? [];
  }

  async add(contentKey: string, entityType: string) {
    const response = await UmbracoCommunityBookmarksService.add({
      body: { contentKey, entityType },
    });
    return response.data;
  }

  async delete(id: string) {
    await UmbracoCommunityBookmarksService.delete({ path: { id } });
  }

  async updateSortOrder(orderedIds: string[]) {
    await UmbracoCommunityBookmarksService.updateSortOrder({
      body: { orderedIds },
    });
  }
}