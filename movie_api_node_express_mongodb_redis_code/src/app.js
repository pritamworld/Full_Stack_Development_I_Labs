import express from "express";
import helmet from "helmet";
import cors from "cors";
import compression from "compression";
import { requestId } from "./middleware/requestId.js";
import routes from "./routes/movieRoutes.js";
import { errorHandler } from "./middleware/errorHandler.js";

const app = express();

app.use(helmet());
app.use(cors({ origin: true }));
app.use(compression());
app.use(express.json({ limit: "1mb" }));
app.use(requestId);

app.get("/health", (req, res) => res.json({ status: "UP", requestId: req.id }));
app.use("/api/v1/movies", routes);
app.use((req, res) =>
  res.status(404).json({
    error: {
      message: "Route not found",
      requestId: req.id,
    },
  }),
);

app.use(errorHandler);
export default app;
