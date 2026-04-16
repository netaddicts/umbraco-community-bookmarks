export const manifests: Array<UmbExtensionManifest> = [
    {
        type: 'icons',
        name: 'Bookmark Icon Library',
        alias: 'Umbraco.Community.Bookmarks.IconLibrary',
        js: () => import('./bookmark-icons')
    },
];