import { describe, expect, it } from "vitest";
import { describeStatus } from "./status.js";

describe("describeStatus", () => {
  it("names the service and the time from the clock", () => {
    const clock = { now: () => new Date("2027-01-01T00:00:00Z") };
    expect(describeStatus("api", clock)).toEqual({ service: "api", time: "2027-01-01T00:00:00.000Z" });
  });
});
