import escapeHtml from "escape-html";

// Eleventy's watch mode can load this module more than once (cache busting), so
// `instanceof` fails across copies. A global symbol survives that.
const isSafeHtml = Symbol.for("wavebeem.isSafeHtml");

function makeSafe(html) {
  return Object.freeze({ [isSafeHtml]: true, html });
}

export function unsafeHtml(value) {
  if (typeof value !== "string") {
    throw new Error(`expected string, got ${typeof value}`);
  }
  return makeSafe(value);
}

function stringifyValue(value) {
  if (value?.[isSafeHtml]) {
    return value.html;
  }
  if (Array.isArray(value)) {
    return value.map(stringifyValue).join("");
  }
  if (value == null || value === false) {
    return "";
  }
  return escapeHtml(String(value));
}

export function html(strings, ...values) {
  return makeSafe(String.raw({ raw: strings }, ...values.map(stringifyValue)));
}

export function unwrapHtml(value) {
  if (value?.[isSafeHtml]) {
    return value.html;
  }
  return value;
}
