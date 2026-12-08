/**
 * Fetch coverage is independent of issue count and workflow completion.
 * A status-zero response is a transport failure, never an HTTP 404.
 */
export function summarizeAuditCoverage(
  pages: readonly { statusCode: number | null; fetchClass: string }[],
) {
  const unreadable = pages.filter(
    (page) =>
      page.statusCode == null ||
      page.statusCode === 0 ||
      page.fetchClass !== "ok",
  ).length;
  const transportErrors = pages.filter(
    (page) => page.statusCode === 0 || page.fetchClass === "error",
  ).length;
  return {
    attempted: pages.length,
    readable: pages.length - unreadable,
    unreadable,
    transportErrors,
    incomplete: pages.length === 0 || unreadable > 0,
  };
}
