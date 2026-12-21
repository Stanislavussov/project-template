import type { Clock } from "../../ports/clock.port.js";

export interface Status {
  service: string;
  time: string;
}

export function describeStatus(service: string, clock: Clock): Status {
  return { service, time: clock.now().toISOString() };
}
