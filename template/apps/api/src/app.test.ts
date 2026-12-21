import type { IncomingMessage, ServerResponse } from "node:http";
import { describe, expect, it } from "vitest";
import { createHandler } from "./app.js";

function call(url: string) {
  const out = { status: 0, body: "" };
  const res = {
    writeHead: (status: number) => {
      out.status = status;
      return res;
    },
    end: (body?: string) => {
      out.body = body ?? "";
    },
  } as unknown as ServerResponse;
  createHandler({ clock: { now: () => new Date(0) } })({ method: "GET", url } as IncomingMessage, res);
  return out;
}

describe("api", () => {
  it("answers / with its status", () => {
    expect(call("/").status).toBe(200);
    expect(JSON.parse(call("/").body).time).toBe("1970-01-01T00:00:00.000Z");
  });

  it("answers 404 elsewhere", () => {
    expect(call("/nope").status).toBe(404);
  });
});
