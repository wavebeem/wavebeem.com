// src/lib/html.js
import { html as ultraHtml } from "ultrahtml";

const isSafeHtml = Symbol.for("wavebeem.isSafeHtml");

function renderArg(val) {
  if (val?.[isSafeHtml]) {
    return val.value;
  }
  if (Array.isArray(val)) {
    return val.map(renderArg).join("");
  }
  // Escape plain strings/numbers by letting ultrahtml serialize a single value
  return ultraHtml`${val}`.value;
}

function normalize(val) {
  if (val?.[isSafeHtml]) {
    return ultraHtml([val.value]);
  }
  if (Array.isArray(val)) {
    return ultraHtml([val.map(renderArg).join("")]);
  }
  return val;
}

export function unsafeHtml(value) {
  if (typeof value !== "string") {
    throw new Error(`expected string, got ${typeof value}`);
  }
  const res = ultraHtml([value]);
  res[isSafeHtml] = true;
  return res;
}

export function html(strings, ...values) {
  const res = ultraHtml(strings, ...values.map(normalize));
  res[isSafeHtml] = true;
  return res;
}

export function unwrapHtml(value) {
  if (value?.[isSafeHtml]) {
    return value.value;
  }
  return value;
}
