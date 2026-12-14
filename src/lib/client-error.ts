/** Client-side error logging hook (no third-party editor telemetry). */
export function reportClientError(error: unknown, context: Record<string, unknown> = {}) {
  console.error(error, context);
}