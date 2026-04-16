export const manifests: Array<UmbExtensionManifest> = [
  {
    type: 'headerApp',
    alias: 'Umbraco.Community.Bookmarks.HeaderApp',
    name: 'Bookmarks Header App',
    element: () => import('./bookmarks-header-app.element.js'),
    weight: 10000,
    meta: {
      label: '#ucbBookmarks_headerAppLabel',
      icon: 'bookmarks-hearts',
    },
  },
  {
    type: 'modal',
    alias: 'Umbraco.Community.Bookmarks.BookmarksModal',
    name: 'Bookmarks Modal',
    element: () => import('./bookmarks-modal.element.js'),
  },
];