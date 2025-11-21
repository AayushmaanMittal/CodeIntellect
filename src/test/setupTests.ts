// install vitest-friendly jest-dom matchers and ensure a clipboard shim for tests
import "@testing-library/jest-dom/vitest";

// jsdom provides navigator, but ensure clipboard exists for tests that set/spy it
if (typeof globalThis.navigator === "undefined") {
  // ensure navigator exists in all environments
  (globalThis as any).navigator = {};
}
if (!("clipboard" in (globalThis as any).navigator)) {
  (globalThis as any).navigator.clipboard = {
    writeText: () => Promise.resolve(),
  };
}