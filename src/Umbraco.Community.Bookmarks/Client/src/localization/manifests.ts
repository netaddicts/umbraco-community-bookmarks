export const manifests: UmbExtensionManifest[] = [
  {
    type: 'localization',
    alias: 'Ucb.Bookmarks.Localization.En',
    name: 'Bookmarks English Localization',
    meta: {
      culture: 'en',
    },
    js: () => import('./en.js'),
  },
];
