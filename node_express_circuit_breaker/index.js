const express = require("express");
const CircuitBreaker = require("opossum");

const app = express();
const SERVER_PORT = 3000;

// 1. Simulating an unstable external/internal network service
const dependencyFetch = async (shouldFail) => {
  if (shouldFail) {
    throw new Error("Service Unavailable");
  }
  return { status: "healthy", data: "Success from remote service" };
};

// 2. Configure Circuit Breaker options
const breakerOptions = {
  timeout: 3000, // If the service takes longer than 3s, trigger a failure
  errorThresholdPercentage: 50, // Trip the circuit if 50% of requests fail
  resetTimeout: 10000, // Wait 10 seconds before attempting to transition to half-open
};

// 3. Wrap your unsafe asynchronous call inside the breaker
const breaker = new CircuitBreaker(dependencyFetch, breakerOptions);

// 4. Set up an optional Fallback response when the circuit is open or failing
breaker.fallback(() => {
    return { 
        status: "fallback", 
        data: "Using locally cached fallback data" 
    };
});

// Optional: Hook into event listeners for clean monitoring metrics
breaker.on("open", () =>
  console.warn("🚨 Circuit BREAKER OPEN! Routing traffic to fallback."),
);

breaker.on("close", () =>
  console.info("✅ Circuit BREAKER CLOSED! Service recovered."),
);

breaker.on("halfOpen", () =>
  console.info("🟡 Circuit HALF-OPEN! Testing dependency health..."),
);

// 5. Use the circuit breaker in your Express route handler
// Example usage: 
// http://localhost:3000/data to test the endpoint normally
// http://localhost:3000/data?fail=true to test the endpoint with forced failure
app.get("/data", async (req, res) => {
  // Query param '?fail=true' forces the mock service to fail
  const shouldFail = req.query.fail === "true";

  try {
    const result = await breaker.fire(shouldFail);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.listen(SERVER_PORT, () =>
  console.log(`Server listening on http://localhost:${SERVER_PORT}`),
);
