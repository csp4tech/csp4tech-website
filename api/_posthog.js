// Shared PostHog server client for the serverless functions in this folder.
// The leading underscore keeps Vercel from exposing this file as an endpoint.
//
// Usage from a function:
//   const { getPostHog } = require("./_posthog");
//   const posthog = getPostHog();            // null when PostHog is not configured
//   if (posthog) {
//     posthog.capture({ distinctId, event: "some_event", properties: {} });
//     await posthog.flush().catch(() => {});  // functions are frozen after responding
//   }
//
// Configuration (set in Vercel / .env, never in source):
//   POSTHOG_API_KEY  - the public project token (phc_...)
//   POSTHOG_HOST     - the PostHog ingestion host
// Missing config never breaks a function: the client is simply absent.

const { PostHog } = require("posthog-node");

let client;

function getPostHog() {
  if (client !== undefined) return client;

  const apiKey = process.env.POSTHOG_API_KEY;
  const host = process.env.POSTHOG_HOST;
  if (!apiKey || !host) {
    if (process.env.NODE_ENV !== "production" && process.env.VERCEL_ENV !== "production") {
      const missing = !apiKey ? "POSTHOG_API_KEY" : "POSTHOG_HOST";
      console.warn(
        missing +
          " variable required by PostHog is missing or un-configured, this causes events to be silently missed. This error stops appearing once " +
          missing +
          " is configured"
      );
    }
    client = null;
    return client;
  }

  // Serverless invocations are torn down once the response is sent, so send
  // each event immediately and keep the network wait short.
  client = new PostHog(apiKey, {
    host,
    flushAt: 1,
    flushInterval: 0,
    requestTimeout: 2000,
    fetchRetryCount: 0,
    enableExceptionAutocapture: true,
    // Native PostHog Logs (OTLP, no OpenTelemetry packages). Only lines sent
    // explicitly through posthog.logger are exported; console output is not.
    logs: { serviceName: "csp4tech-website-api" },
  });
  return client;
}

module.exports = { getPostHog };
