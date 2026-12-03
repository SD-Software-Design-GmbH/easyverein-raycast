import { describe, expect, it } from "vitest";
import { hashKey, needsRenewal, pickKey, renewedKeyValue } from "./apiKey";

describe("pickKey", () => {
  it("uses the configured key when nothing is stored", () => {
    expect(pickKey("configured", undefined)).toBe("configured");
  });

  it("uses the renewed key while it stems from the configured key", () => {
    expect(pickKey("configured", renewedKeyValue("configured", "renewed"))).toBe("renewed");
  });

  it("uses the configured key once it was changed in the preferences", () => {
    expect(pickKey("new", renewedKeyValue("configured", "renewed"))).toBe("new");
  });

  it("ignores unreadable values", () => {
    expect(pickKey("configured", "{")).toBe("configured");
  });
});

describe("renewedKeyValue", () => {
  it("stores only a hash of the configured key", () => {
    expect(renewedKeyValue("configured", "renewed")).not.toContain('"configured"');
    expect(renewedKeyValue("configured", "renewed")).toContain(hashKey("configured"));
  });
});

describe("needsRenewal", () => {
  it("reads the header case-insensitively", () => {
    expect(needsRenewal(new Headers({ token_refresh_needed: "True" }))).toBe(true);
  });

  it("is false without the header or when it is false", () => {
    expect(needsRenewal(new Headers())).toBe(false);
    expect(needsRenewal(new Headers({ token_refresh_needed: "False" }))).toBe(false);
  });
});
