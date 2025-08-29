/// <reference types="vitest" />
/// <reference types="@testing-library/jest-dom" />

import { vi, expect, test, describe, beforeEach, afterEach, it } from "vitest";

declare global {
  const vi: typeof import("vitest")["vi"];
  const expect: typeof import("vitest")["expect"];
  const test: typeof import("vitest")["test"];
  const describe: typeof import("vitest")["describe"];
  const beforeEach: typeof import("vitest")["beforeEach"];
  const afterEach: typeof import("vitest")["afterEach"];
  const it: typeof import("vitest")["it"];
}
