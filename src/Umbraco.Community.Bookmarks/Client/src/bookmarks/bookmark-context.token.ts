import { UmbContextToken } from '@umbraco-cms/backoffice/context-api';
import type { UmbContextMinimal } from '@umbraco-cms/backoffice/context-api';
import type { BookmarkContext } from './bookmark-context.js';

export const BOOKMARK_CONTEXT = new UmbContextToken<BookmarkContext & UmbContextMinimal>(
  'BookmarkContext',
);