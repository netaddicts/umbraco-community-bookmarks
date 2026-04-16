import type {
  UmbEntryPointOnInit,
  UmbEntryPointOnUnload,
} from "@umbraco-cms/backoffice/extension-api";
import { BookmarkContext } from "../bookmarks/bookmark-context.js";

export const onInit: UmbEntryPointOnInit = (host, _extensionRegistry) => {
  new BookmarkContext(host);
};

export const onUnload: UmbEntryPointOnUnload = (_host, _extensionRegistry) => {
  //console.log("Goodbye from my extension 👋");
};