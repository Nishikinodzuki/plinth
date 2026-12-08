import { describe, expect, test } from "bun:test";
import { getErrorMessage, getErrorStatus, toRawRequestError } from "./index";

describe("getErrorMessage", () => {
  test("prefers detail, message and title", () => {
    expect(getErrorMessage({ value: { detail: "Detail" } })).toBe("Detail");
    expect(getErrorMessage({ value: { message: "Message" } })).toBe("Message");
    expect(getErrorMessage({ value: { title: "Title" } })).toBe("Title");
  });

  test("falls back to a generic message", () => {
    expect(getErrorMessage(undefined)).toBe("Request failed");
    expect(getErrorMessage({})).toBe("Request failed");
  });
});

describe("getErrorStatus", () => {
  test("reads status from value or error", () => {
    expect(getErrorStatus({ value: { status: 404 } })).toBe(404);
    expect(getErrorStatus({ status: 401 })).toBe(401);
  });

  test("returns null when there is no status", () => {
    expect(getErrorStatus(null)).toBeNull();
    expect(getErrorStatus({})).toBeNull();
  });
});

describe("toRawRequestError", () => {
  test("copies message and status", () => {
    const error = toRawRequestError({
      value: { detail: "Not found", status: 404 },
    });

    expect(error.message).toBe("Not found");
    expect(error.status).toBe(404);
  });
});
