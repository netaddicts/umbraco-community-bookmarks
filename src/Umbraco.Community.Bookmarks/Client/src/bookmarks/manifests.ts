import type { ManifestRepository } from '@umbraco-cms/backoffice/extension-registry';
import { BookmarkRepository } from './bookmark-repository.js';

const repositoryManifest: ManifestRepository = {
  type: 'repository',
  alias: 'Umbraco.Community.Bookmarks.Repository',
  name: 'Bookmark Repository',
  api: BookmarkRepository,
};

export const manifests = [repositoryManifest];
