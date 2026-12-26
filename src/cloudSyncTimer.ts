/**
 * While the hub delivers change notices, a healthy vault can wait up to
 * six hours between checks. A retryable error still needs a timer turn
 * because the hub cannot report a local failure.
 */
export function timedCloudSyncDue(input: {
  hubDelivering: boolean;
  lastCompletedAt: number;
  now: number;
  backstopMs: number;
  retryableError: boolean;
}): boolean {
  if (input.retryableError) return true;
  return !(
    input.hubDelivering && input.now - input.lastCompletedAt < input.backstopMs
  );
}
