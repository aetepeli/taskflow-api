import fs from "fs/promises";
import path from "path";
import crypto from "crypto";
import { Task, CreateTaskDTO, UpdateTaskDTO } from "../types/task.type";

const DATA_FILE_PATH = path.resolve(process.cwd(), "data", "tasks.json");

const readTasks = async (): Promise<Task[]> => {
  try {
    const content = await fs.readFile(DATA_FILE_PATH, "utf-8");
    return JSON.parse(content) as Task[];
  } catch (error: unknown) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") {
      await fs.mkdir(path.dirname(DATA_FILE_PATH), { recursive: true });
      await fs.writeFile(DATA_FILE_PATH, "[]", "utf-8");
      return [];
    }
    throw error;
  }
};

const writeTasks = async (tasks: Task[]): Promise<void> => {
  await fs.writeFile(DATA_FILE_PATH, JSON.stringify(tasks, null, 2), "utf-8");
};

export const taskService = {
  async getAll(): Promise<Task[]> {
    return readTasks();
  },

  async getById(id: string): Promise<Task | undefined> {
    const tasks = await readTasks();
    return tasks.find((task) => task.id === id);
  },

  async create(payload: CreateTaskDTO): Promise<Task> {
    const tasks = await readTasks();
    const now = new Date().toISOString();

    const newTask: Task = {
      id: crypto.randomUUID(),
      title: payload.title,
      description: payload.description ?? "",
      status: payload.status ?? "pending",
      priority: payload.priority ?? "medium",
      assignee: payload.assignee ?? "unassigned",
      createdAt: now,
      updatedAt: now,
    };

    tasks.push(newTask);
    await writeTasks(tasks);
    return newTask;
  },

  async update(id: string, payload: UpdateTaskDTO): Promise<Task | null> {
    const tasks = await readTasks();
    const index = tasks.findIndex((task) => task.id === id);

    if (index === -1) {
      return null;
    }

    const updatedTask: Task = {
      ...tasks[index],
      ...payload,
      id: tasks[index].id,
      createdAt: tasks[index].createdAt,
      updatedAt: new Date().toISOString(),
    };

    tasks[index] = updatedTask;
    await writeTasks(tasks);
    return updatedTask;
  },

  async remove(id: string): Promise<Task | null> {
    const tasks = await readTasks();
    const index = tasks.findIndex((task) => task.id === id);

    if (index === -1) {
      return null;
    }

    const [deletedTask] = tasks.splice(index, 1);
    await writeTasks(tasks);
    return deletedTask;
  },
};
