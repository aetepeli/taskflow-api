import { Request, Response, NextFunction } from "express";
import { taskService } from "../services/task.service";
import { CreateTaskDTO, UpdateTaskDTO } from "../types/task.type";

export const taskController = {
  async getAllTasks(
    _req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void> {
    try {
      const tasks = await taskService.getAll();
      res.status(200).json({ count: tasks.length, data: tasks });
    } catch (error) {
      next(error);
    }
  },

  async getTaskById(
    req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void> {
    try {
      const id = String(req.params.id);
      const task = await taskService.getById(id);

      if (!task) {
        res.status(404).json({ message: "Görev bulunamadı." });
        return;
      }

      res.status(200).json({ data: task });
    } catch (error) {
      next(error);
    }
  },

  async createTask(
    req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void> {
    try {
      const payload = req.body as CreateTaskDTO;

      if (!payload.title) {
        res.status(400).json({ message: "title alanı zorunludur." });
        return;
      }

      const createdTask = await taskService.create(payload);
      res
        .status(201)
        .json({ message: "Görev oluşturuldu.", data: createdTask });
    } catch (error) {
      next(error);
    }
  },

  async updateTask(
    req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void> {
    try {
      const id = String(req.params.id);
      const payload = req.body as UpdateTaskDTO;

      const updatedTask = await taskService.update(id, payload);

      if (!updatedTask) {
        res.status(404).json({ message: "Güncellenecek görev bulunamadı." });
        return;
      }

      res
        .status(200)
        .json({ message: "Görev güncellendi.", data: updatedTask });
    } catch (error) {
      next(error);
    }
  },

  async deleteTask(
    req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void> {
    try {
      const id = String(req.params.id);
      const deletedTask = await taskService.remove(id);

      if (!deletedTask) {
        res.status(404).json({ message: "Silinecek görev bulunamadı." });
        return;
      }

      res.status(200).json({ message: "Görev silindi.", data: deletedTask });
    } catch (error) {
      next(error);
    }
  },
};
