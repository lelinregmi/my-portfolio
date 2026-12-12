import { describe, expect, it } from "vitest";
import { isBacklinkColumnUnavailable } from "./publicContent";

describe("isBacklinkColumnUnavailable", () => {
  it("recognizes missing backlink column errors", () => {
    expect(
      isBacklinkColumnUnavailable({
        code: "42703",
        message: "column blogs.backlink_url does not exist",
      }),
    ).toBe(true);
    expect(
      isBacklinkColumnUnavailable({
        code: "PGRST204",
        message: "Could not find the 'backlink_url' column in the schema cache",
      }),
    ).toBe(true);
  });

  it("does not treat unrelated database errors as a missing backlink column", () => {
    expect(isBacklinkColumnUnavailable({ code: "42501", message: "permission denied" })).toBe(false);
    expect(isBacklinkColumnUnavailable(null)).toBe(false);
  });
});
