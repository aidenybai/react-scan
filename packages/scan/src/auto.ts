import "./polyfills";
// Prioritize bippy side-effect
import "bippy";

import { IS_CLIENT } from "~web/utils/constants";
import { type Options, scan } from "./index";

// Read configuration from a `data-options='{"enabled":false}'` attribute on
// the loading <script> tag. Must run synchronously at module top-level so
// `document.currentScript` still points at our script tag. Field validation
// is left to `scan()` -> `validateOptions`, which already warns on bad values.
const readScriptOptions = (): Options => {
  const script = document.currentScript;
  const rawOptions = script instanceof HTMLScriptElement ? script.dataset.options : undefined;
  if (!rawOptions) return {};

  try {
    const parsedOptions: unknown = JSON.parse(rawOptions);
    if (
      typeof parsedOptions === "object" &&
      parsedOptions !== null &&
      !Array.isArray(parsedOptions)
    ) {
      return parsedOptions as Options;
    }
  } catch {
    // Fall through to the warning below
  }
  // oxlint-disable-next-line no-console
  console.warn("[React Scan] data-options must be a JSON object");
  return {};
};

if (IS_CLIENT) {
  scan(readScriptOptions());
  window.reactScan = scan;
}

export * from "./core";
