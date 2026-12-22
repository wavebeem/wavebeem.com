import { html as ultraHtml } from "ultrahtml";

// Eleventy's watch mode can load this module more than once (cache busting), so
// `instanceof` fails across copies. A global symbol survives that.
const isSafeHtml = Symbol.for("wavebeem.isSafeHtml");

export function unsafeHtml(value) {
  if (!(typeof value === "string")) {
    throw new Error(`expected string, got ${typeof value}`);
  }
  const res = ultraHtml([value]);
  res[isSafeHtml] = true;
  return res;
}

export function html(strings, ...values) {
  const res = ultraHtml(strings, ...values);
  res[isSafeHtml] = true;
  return res;
}

export function unwrapHtml(value) {
  if (value?.[isSafeHtml]) {
    return value.value;
  }
  return value;
}
