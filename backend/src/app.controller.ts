import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
} from '@nestjs/common';

@Controller()
export class AppController {
  private tasks = [
    {
      id: 1,
      title: 'Complete frontend design',
      description: 'Build the dashboard according to Figma design',
      status: 'In Progress',
      priority: 'High',
      dueDate: '2026-08-15',
    },
    {
      id: 2,
      title: 'Connect backend API',
      description: 'Connect the tasks API with the frontend',
      status: 'Completed',
      priority: 'High',
      dueDate: '2026-08-14',
    },
    {
      id: 3,
      title: 'Create task form',
      description: 'Create a form to add new tasks',
      status: 'Pending',
      priority: 'Medium',
      dueDate: '2026-08-18',
    },
    {
      id: 4,
      title: 'Test application',
      description: 'Test all dashboard functionality',
      status: 'Pending',
      priority: 'Low',
      dueDate: '2026-08-20',
    },
  ];

  // HOME
  @Get()
  getHello(): string {
    return 'Task Management Backend is running!';
  }

  // GET ALL TASKS
  @Get('tasks')
  getTasks() {
    return this.tasks;
  }

  // CREATE TASK
  @Post('tasks')
  createTask(@Body() task: any) {
    const newTask = {
      id: Date.now(),
      title: task.title,
      description: task.description || '',
      status: task.status || 'Pending',
      priority: task.priority || 'Medium',
      dueDate: task.dueDate || '',
    };

    this.tasks.push(newTask);

    return newTask;
  }

  // UPDATE TASK
  @Patch('tasks/:id')
  updateTask(
    @Param('id') id: string,
    @Body() updatedTask: any,
  ) {
    const taskId = Number(id);

    const taskIndex = this.tasks.findIndex(
      (task) => task.id === taskId,
    );

    if (taskIndex === -1) {
      return {
        message: 'Task not found',
      };
    }

    this.tasks[taskIndex] = {
      ...this.tasks[taskIndex],
      ...updatedTask,
      id: taskId,
    };

    return this.tasks[taskIndex];
  }

  // DELETE TASK
  @Delete('tasks/:id')
  deleteTask(@Param('id') id: string) {
    const taskId = Number(id);

    const taskIndex = this.tasks.findIndex(
      (task) => task.id === taskId,
    );

    if (taskIndex === -1) {
      return {
        message: 'Task not found',
      };
    }

    const deletedTask = this.tasks[taskIndex];

    this.tasks.splice(taskIndex, 1);

    return {
      message: 'Task deleted successfully',
      task: deletedTask,
    };
  }
}