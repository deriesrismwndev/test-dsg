import { Request, Response } from 'express';
import { taskService } from '../services/task.service';
import { createTaskSchema, updateTaskSchema } from '../validators/task.validator';

export class TaskController {
  async getAllTasks(req: Request, res: Response) {
    const { status } = req.query;
    const tasks = await taskService.getAllTasks(status as string | undefined);
    res.status(200).json({ success: true, data: tasks });
  }

  async getTaskById(req: Request, res: Response) {
    const { id } = req.params as { id: string };
    const task = await taskService.getTaskById(id);
    
    if (!task) {
      return res.status(404).json({ success: false, message: 'Task not found' });
    }
    
    res.status(200).json({ success: true, data: task });
  }

  async createTask(req: Request, res: Response) {
    const validatedData = createTaskSchema.parse(req.body);
    const task = await taskService.createTask(validatedData);
    
    res.status(201).json({ success: true, data: task });
  }

  async updateTask(req: Request, res: Response) {
    const { id } = req.params as { id: string };
    
    // Check if task exists before updating
    const existingTask = await taskService.getTaskById(id);
    if (!existingTask) {
      return res.status(404).json({ success: false, message: 'Task not found' });
    }
    
    const validatedData = updateTaskSchema.parse(req.body);
    const updatedTask = await taskService.updateTask(id, validatedData);
    
    res.status(200).json({ success: true, data: updatedTask });
  }

  async deleteTask(req: Request, res: Response) {
    const { id } = req.params as { id: string };
    
    // Check if task exists before deleting
    const existingTask = await taskService.getTaskById(id);
    if (!existingTask) {
      return res.status(404).json({ success: false, message: 'Task not found' });
    }
    
    await taskService.deleteTask(id);
    res.status(200).json({ success: true, message: 'Task deleted successfully' });
  }
}

export const taskController = new TaskController();
