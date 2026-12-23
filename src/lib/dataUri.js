import { unsafeHtml, unwrapHtml } from "./html.js";

export function dataUri(mimeType, content) {
  const raw = unwrapHtml(content);
  return unsafeHtml(`url("data:${mimeType},${encodeURIComponent(raw)}")`);
}
