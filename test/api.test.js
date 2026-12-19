import assert from "node:assert/strict";
import test from "node:test";
import { apiBaseFrom, apiRequest } from "../lib/api.js";

test("PEEKABOOP_API allows http only on loopback and never echoes credentials", async () => {
  assert.equal(apiBaseFrom({ PEEKABOOP_API: "https://api.peekaboop.dev/" }), "https://api.peekaboop.dev");
  assert.equal(apiBaseFrom({ PEEKABOOP_API: "http://127.0.0.1:9" }), "http://127.0.0.1:9");
  assert.equal(apiBaseFrom({ PEEKABOOP_API: "http://localhost:9/" }), "http://localhost:9");
  assert.equal(apiBaseFrom({ PEEKABOOP_API: "http://[::1]:9" }), "http://[::1]:9");
  assert.equal(apiBaseFrom({ PEEKABOOP_API: "HTTP://LOCALHOST" }), "http://localhost");
  assert.throws(
    () => apiBaseFrom({ PEEKABOOP_API: "http://localhost.evil.com" }),
    (err) => err.code === "config" && !/localhost\.evil\.com/.test(err.message),
  );
  assert.throws(
    () => apiBaseFrom({ PEEKABOOP_API: "http://127.0.0.1.nip.io" }),
    (err) => err.code === "config" && !/nip\.io/.test(err.message),
  );

  assert.throws(
    () => apiBaseFrom({ PEEKABOOP_API: "http://example.com" }),
    (err) => {
      assert.equal(err.code, "config");
      assert.match(err.message, /https/);
      assert.doesNotMatch(err.message, /example\.com/);
      return true;
    },
  );
  assert.throws(
    () => apiBaseFrom({ PEEKABOOP_API: "https://user:s3cret@api.peekaboop.dev" }),
    (err) => {
      assert.equal(err.code, "config");
      assert.equal(err.message.includes("s3cret"), false);
      assert.equal(err.message.includes("user:s3cret"), false);
      return true;
    },
  );
  assert.throws(
    () => apiBaseFrom({ PEEKABOOP_API: "http://user:s3cret@127.0.0.1:9" }),
    (err) => err.code === "config" && !err.message.includes("s3cret"),
  );

  await assert.rejects(
    () => apiRequest({
      env: { PEEKABOOP_API: "http://127.0.0.1:9" },
      method: "POST",
      apiPath: "/v1/publish",
      fetchImpl: async () => {
        throw new Error("connect failed for user:s3cret");
      },
    }),
    (err) => {
      assert.equal(err.code, "network");
      assert.equal(err.message.includes("s3cret"), false);
      assert.match(err.message, /http:\/\/127\.0\.0\.1:9/);
      return true;
    },
  );
});

test("site_flagged names the flagged files and the short reason", async () => {
  await assert.rejects(
    () =>
      apiRequest({
        env: { PEEKABOOP_API: "https://api.peekaboop.dev" },
        method: "POST",
        apiPath: "/v1/publish",
        fetchImpl: async () =>
          new Response(
            JSON.stringify({
              error: {
                code: "site_flagged",
                message: "This preview was hidden after an image check. The URL has not expired. Do not publish a new link. Ask for a review if the image is from a game, film, or TV show.",
                files: [{ path: "images/cover-page.jpg", reason: "violence" }],
              },
            }),
            { status: 409, headers: { "content-type": "application/json" } },
          ),
      }),
    (err) => {
      assert.equal(err.code, "site_flagged");
      assert.match(err.message, /images\/cover-page\.jpg \(violence\)/);
      assert.doesNotMatch(err.message, /0\.\d+/);
      return true;
    },
  );
});
