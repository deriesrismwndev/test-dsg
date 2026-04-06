import request from 'supertest';
import app from '../src/app';
import { taskService } from '../src/services/task.service';

jest.mock('../src/services/task.service');

describe('Task API Endpoints', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('GET /api/tasks', () => {
    it('should return a list of tasks', async () => {
      const mockTasks = [
        { id: '1', title: 'Task 1', description: null, status: 'TODO', createdAt: new Date(), updatedAt: new Date() },
        { id: '2', title: 'Task 2', description: 'Desc', status: 'DONE', createdAt: new Date(), updatedAt: new Date() },
      ];
      (taskService.getAllTasks as jest.Mock).mockResolvedValue(mockTasks);

      const res = await request(app).get('/api/tasks');

      expect(res.status).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.data.length).toBe(2);
      expect(taskService.getAllTasks).toHaveBeenCalledTimes(1);
    });
  });

  describe('POST /api/tasks', () => {
    it('should create a new task when given valid data', async () => {
      const newTaskData = { title: 'New Task', description: 'Some description' };
      const createdTask = { id: '1', ...newTaskData, status: 'TODO', createdAt: new Date(), updatedAt: new Date() };
      
      (taskService.createTask as jest.Mock).mockResolvedValue(createdTask);

      const res = await request(app)
        .post('/api/tasks')
        .send(newTaskData);

      expect(res.status).toBe(201);
      expect(res.body.success).toBe(true);
      expect(res.body.data.title).toBe('New Task');
      expect(taskService.createTask).toHaveBeenCalledWith(newTaskData);
    });

    it('should return 400 when validation fails (missing title)', async () => {
      const res = await request(app)
        .post('/api/tasks')
        .send({ description: 'No title' });

      expect(res.status).toBe(400);
      expect(res.body.success).toBe(false);
      expect(res.body.message).toBe('Validation Error');
      expect(res.body.errors[0].path).toBe('title');
      expect(taskService.createTask).not.toHaveBeenCalled();
    });
  });

  describe('GET /api/tasks/:id', () => {
    it('should return 404 when task is not found', async () => {
      (taskService.getTaskById as jest.Mock).mockResolvedValue(null);

      const res = await request(app).get('/api/tasks/not-found-id');

      expect(res.status).toBe(404);
      expect(res.body.success).toBe(false);
      expect(res.body.message).toBe('Task not found');
    });
  });
});
