# Node Express Circuit Breaker

A small Node.js demo of the **Circuit Breaker** pattern using [Express](https://expressjs.com/) and [Opossum](https://nodeshift.dev/opossum/). A mock "unstable" dependency is wrapped in a circuit breaker so you can watch the circuit open, fall back, and recover.

## Table of Contents

- [What is a Circuit Breaker?](#what-is-a-circuit-breaker)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Running the App](#running-the-app)
- [API](#api)
- [Try It: Step-by-Step Walkthrough](#try-it-step-by-step-walkthrough)
- [Configuration](#configuration)
- [How It Works](#how-it-works)
- [Project Structure](#project-structure)
- [Troubleshooting](#troubleshooting)
- [License](#license)

## What is a Circuit Breaker?

When a downstream service starts failing, continuing to call it wastes resources and can cause cascading failures. A circuit breaker monitors calls and moves between three states:

| State         | Behavior                                                                                      |
| ------------- | --------------------------------------------------------------------------------------------- |
| **Closed**    | Normal operation. Requests reach the dependency; failures are counted.                        |
| **Open**      | Too many failures. Requests skip the dependency and return the fallback immediately.          |
| **Half-open** | After a cool-down, one trial request is let through. Success closes the circuit; failure reopens it. |

## Prerequisites

- [Node.js](https://nodejs.org/) 18 or newer (developed and tested on Node 22)
- npm (bundled with Node.js)
- `curl` or a browser for sending requests

Check your versions:

```bash
node -v
npm -v
```

## Installation

```bash
# 1. Go to the project folder
cd node_express_circuit_breaker

# 2. Install dependencies
npm install
```

This installs `express` and `opossum`, plus `nodemon` as a dev dependency.

## Running the App

| Command       | Description                                               |
| ------------- | --------------------------------------------------------- |
| `npm start`   | Run the server with Node.                                 |
| `npm run dev` | Run with `nodemon`, restarting automatically on file changes. |

Once running, you should see:

```
Server listening on http://localhost:3000
```

Stop the server with `Ctrl + C`.

## API

### `GET /data`

Calls the mock dependency through the circuit breaker.

| Query param  | Type   | Description                                                       |
| ------------ | ------ | ----------------------------------------------------------------- |
| `fail`       | string | Set to `true` to make the mock dependency throw an error.         |

**Responses**

Dependency healthy and circuit closed (or half-open and the trial succeeds):

```json
{ "status": "healthy", "data": "Success from remote service" }
```

Dependency failed, or circuit is open (HTTP status is still `200`):

```json
{ "status": "fallback", "data": "Using locally cached fallback data" }
```

> **Note:** Because a fallback is registered, failures do not produce an HTTP error. Clients detect degraded mode by checking `"status": "fallback"` in the body. The `500` branch in the route handler is only reached if the fallback itself throws.

## Try It: Step-by-Step Walkthrough

Start the server in one terminal (`npm start`) and run these in another. Watch the server terminal for state-change messages.

**1. Healthy request**

```bash
curl http://localhost:3000/data
# {"status":"healthy","data":"Success from remote service"}
```

**2. Force failures to trip the circuit**

Send several failing requests in a row:

```bash
curl "http://localhost:3000/data?fail=true"
curl "http://localhost:3000/data?fail=true"
curl "http://localhost:3000/data?fail=true"
```

Each returns the fallback response. After the failure rate exceeds 50%, the server logs:

```
🚨 Circuit BREAKER OPEN! Routing traffic to fallback.
```

**3. Observe the open circuit**

While the circuit is open, even a normal request gets the fallback, because the dependency is not called at all:

```bash
curl http://localhost:3000/data
# {"status":"fallback","data":"Using locally cached fallback data"}
```

**4. Wait for recovery**

Wait at least **10 seconds** (`resetTimeout`), then send a normal request:

```bash
curl http://localhost:3000/data
# {"status":"healthy","data":"Success from remote service"}
```

The server logs:

```
🟡 Circuit HALF-OPEN! Testing dependency health...
✅ Circuit BREAKER CLOSED! Service recovered.
```

> **Tip:** The circuit does not trip on a single failure among successes. The error rate must be **greater than** 50% (for example, a 1-success / 1-failure / 1-success / 1-failure sequence sits at exactly 50% and stays closed). Send consecutive failures to open it reliably.

## Configuration

Settings live in `index.js`:

| Setting                    | Value   | Meaning                                                                 |
| -------------------------- | ------- | ----------------------------------------------------------------------- |
| `SERVER_PORT`              | `3000`  | Port the Express server listens on.                                     |
| `timeout`                  | `3000`  | A call taking longer than 3 s is counted as a failure.                  |
| `errorThresholdPercentage` | `50`    | The circuit opens when the failure rate exceeds this percentage.        |
| `resetTimeout`             | `10000` | Milliseconds to stay open before moving to half-open.                   |

To change the port, edit `SERVER_PORT` in `index.js`. See the [Opossum docs](https://nodeshift.dev/opossum/) for more options (for example `volumeThreshold`, `rollingCountTimeout`).

## How It Works

1. `dependencyFetch` simulates a remote service. It throws `"Service Unavailable"` when called with `true`.
2. `new CircuitBreaker(dependencyFetch, breakerOptions)` wraps it.
3. `breaker.fallback(...)` defines the response returned when a call fails or the circuit is open.
4. `breaker.on("open" | "close" | "halfOpen", ...)` logs state transitions.
5. The `/data` route calls `breaker.fire(shouldFail)` and returns the result as JSON.

## Project Structure

```
node_express_circuit_breaker/
├── index.js           # Express server and circuit breaker setup
├── package.json       # Scripts and dependencies
├── package-lock.json
└── README.md
```

## Troubleshooting

- **`Error: listen EADDRINUSE: address already in use :::3000`**: another process is using port 3000. Stop it, or change `SERVER_PORT` in `index.js`.
  ```bash
  lsof -i :3000   # find the process
  kill <PID>
  ```
- **`Cannot find module 'express'`**: run `npm install`.
- **Circuit never opens**: send more consecutive failing requests. The failure rate must exceed 50%.
- **Circuit stays on fallback**: wait the full 10 seconds, then send a request *without* `?fail=true` so the half-open trial succeeds.
- **`npm test` fails**: no tests are defined yet; this is expected.

## License

ISC. Author: Dr. Moxdroid.
