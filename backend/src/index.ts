import express from "express";
import cors from "cors";
import ticketsRouter from "./routes/tickets.routes";
import { errorHandler } from "./middleware/errorHandler";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.use("/api/tickets", ticketsRouter);

app.use(errorHandler);

export default app;
