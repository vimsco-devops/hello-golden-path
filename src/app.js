const express = require("express");

function createApp() {
  const app = express();
  app.use(express.json());

  // Liveness: is the process up? Kept deliberately dumb — no dependency checks.
  app.get("/healthz", (req, res) => {
    res.status(200).json({ status: "ok" });
  });

  // Readiness: is the service ready to take traffic? This is the probe the
  // golden path's guardrail policy (policy/guardrails.rego) requires every
  // Deployment to wire up, and what the progressive-delivery health check
  // polls during a canary rollout.
  app.get("/ready", (req, res) => {
    res.status(200).json({ status: "ready" });
  });

  // Replace this with your service's real routes.
  app.get("/api/hello", (req, res) => {
    res.status(200).json({ message: "hello from the golden path" });
  });

  return app;
}

module.exports = { createApp };
