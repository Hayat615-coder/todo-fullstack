import express from "express";
import cors from "cors";
import { HttpError } from "./errors.js";
import { errorHandler } from "./middleware/errorHandler.js";
import todosRouter from "./routes/todos.js";
import listsRouter from "./routes/lists.js";
import statsRouter from "./routes/stats.js";
const app = express();

app.use(cors({ origin: process.env.CLIENT_URL }));
app.use(express.json());
app.use("/api/todos", todosRouter);
app.use("/api/stats", statsRouter);
app.use("/api/lists", listsRouter);

app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});
app.use((req, res) => {
  throw new HttpError(404, "Not found");
});
app.use(errorHandler);
export default app;
