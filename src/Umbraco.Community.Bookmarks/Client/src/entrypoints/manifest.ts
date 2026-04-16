export const manifests: Array<UmbExtensionManifest> = [
  {
    name: "Umbraco Community Bookmarks Entrypoint",
    alias: "Umbraco.Community.Bookmarks.Entrypoint",
    type: "backofficeEntryPoint",
    js: () => import("./entrypoint.js"),
  },
];
