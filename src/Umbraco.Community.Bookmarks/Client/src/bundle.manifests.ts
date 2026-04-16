import { manifests as entrypoints } from "./entrypoints/manifest.js";
import { manifests as workspaceActions } from "./workspace-actions/bookmark/manifests.js";
import { manifests as bookmarks } from "./bookmarks/manifests.js";
import { manifests as icons } from "./icons/manifest.js";
import { manifests as headerApps } from "./header-apps/manifests.js";
import { manifests as localization } from "./localization/manifests.js";

// Job of the bundle is to collate all the manifests from different parts of the extension and load other manifests
// We load this bundle from umbraco-package.json
export const manifests: Array<UmbExtensionManifest> = [
  ...entrypoints,
  ...workspaceActions,
  ...bookmarks,
  ...icons,
  ...headerApps,
  ...localization,
];