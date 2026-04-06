import prisma from '../lib/prisma';
import { CreateTaskDTO, UpdateTaskDTO } from '../validators/task.validator';

export class TaskService {
  async getAllTasks(status?: string) {
    return prisma.task.findMany({
      where: status ? { status } : {},
      include: { category: true },
      orderBy: { createdAt: 'desc' },
    });
  }

  async getTaskById(id: string) {
    return prisma.task.findUnique({
      where: { id },
      include: { category: true },
    });
  }

  async createTask(data: CreateTaskDTO) {
    return prisma.task.create({
      data,
      include: { category: true },
    });
  }

  async updateTask(id: string, data: UpdateTaskDTO) {
    return prisma.task.update({
      where: { id },
      data,
      include: { category: true },
    });
  }

  async deleteTask(id: string) {
    return prisma.task.delete({
      where: { id },
    });
  }
}

export const taskService = new TaskService();
