export const manifests: UmbExtensionManifest[] = [
  {
    type: 'workspaceAction',
    alias: 'Umbraco.Community.Bookmarks.WorkspaceAction.Bookmark.Document',
    name: 'Bookmark Document Workspace Action',
    api: () => import('./bookmark-workspace-action.js'),
    element: () => import('./bookmark-workspace-action.element.js'),
    weight: 1100,
    meta: {
      label: '#ucbBookmarks_addBookmarkLabel',
      look: 'secondary',
    },
    conditions: [
      {
        alias: 'Umb.Condition.WorkspaceAlias',
        match: 'Umb.Workspace.Document',
      },
    ],
  },
  {
    type: 'workspaceAction',
    alias: 'Umbraco.Community.Bookmarks.WorkspaceAction.Bookmark.Media',
    name: 'Bookmark Media Workspace Action',
    api: () => import('./bookmark-workspace-action.js'),
    element: () => import('./bookmark-workspace-action.element.js'),
    weight: 1100,
    meta: {
      label: '#ucbBookmarks_addBookmarkLabel',
      look: 'secondary',
    },
    conditions: [
      {
        alias: 'Umb.Condition.WorkspaceAlias',
        match: 'Umb.Workspace.Media',
      },
    ],
  },
];