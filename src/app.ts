import express, { Request, Response, NextFunction } from "express";
import { loggerMiddleware } from "./middlewares/logger.middleware";
import taskRoutes from "./routes/task.routes";

const app = express();

app.use(express.json());
app.use(loggerMiddleware);

app.use("/tasks", taskRoutes);

app.use((_req: Request, res: Response) => {
  res.status(404).json({ message: "İstenen endpoint bulunamadı." });
});

app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
  console.error(err.stack);
  res.status(500).json({ message: "Sunucu hatası oluştu." });
});

export default app;
