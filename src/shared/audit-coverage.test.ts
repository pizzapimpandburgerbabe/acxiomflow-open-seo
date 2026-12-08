import { describe, expect, it } from "vitest";
import { summarizeAuditCoverage } from "./audit-coverage";

describe("summarizeAuditCoverage", () => {
  it("flags a completed 120-page audit with 72 transport errors as incomplete", () => {
    const pages = [
      ...Array.from({ length: 48 }, () => ({
        statusCode: 200,
        fetchClass: "ok",
      })),
      ...Array.from({ length: 72 }, () => ({
        statusCode: 0,
        fetchClass: "error",
      })),
    ];
    expect(summarizeAuditCoverage(pages)).toEqual({
      attempted: 120,
      readable: 48,
      unreadable: 72,
      transportErrors: 72,
      incomplete: true,
    });
  });

  it("distinguishes HTTP errors from transport failures and blocked fetches", () => {
    expect(
      summarizeAuditCoverage([
        { statusCode: 200, fetchClass: "ok" },
        { statusCode: 404, fetchClass: "ok" },
        { statusCode: 403, fetchClass: "blocked" },
        { statusCode: 429, fetchClass: "rate_limited" },
        { statusCode: 0, fetchClass: "error" },
      ]),
    ).toEqual({
      attempted: 5,
      readable: 2,
      unreadable: 3,
      transportErrors: 1,
      incomplete: true,
    });
  });

  it("does not imply coverage when there are no recorded pages", () => {
    expect(summarizeAuditCoverage([]).incomplete).toBe(true);
  });

  it("does not count a missing HTTP status as a classified response", () => {
    expect(
      summarizeAuditCoverage([{ statusCode: null, fetchClass: "ok" }]),
    ).toEqual({
      attempted: 1,
      readable: 0,
      unreadable: 1,
      transportErrors: 0,
      incomplete: true,
    });
  });

  it("accepts successfully retrieved pages", () => {
    expect(
      summarizeAuditCoverage([{ statusCode: 200, fetchClass: "ok" }])
        .incomplete,
    ).toBe(false);
  });
});
