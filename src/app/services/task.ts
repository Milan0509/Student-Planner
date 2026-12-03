import { Injectable } from '@angular/core';

export type Priority = 'Low' | 'Medium' | 'High';
export type TaskFilter = 'All' | 'Pending' | 'Completed' | 'Overdue';

export interface Task {
  id: string;
  title: string;
  subject: string;
  dueDate: string;
  priority: Priority;
  completed: boolean;
}

@Injectable({
  providedIn: 'root',
})
export class TaskService {
  private readonly storageKey = 'student-planner-tasks';
  private tasks: Task[] = this.loadTasks();

  getTasks(): Task[] {
    return [...this.tasks];
  }

  addTask(task: Omit<Task, 'id' | 'completed'>): void {
    this.tasks = [
      ...this.tasks,
      { ...task, id: crypto.randomUUID(), completed: false },
    ];
    this.saveTasks();
  }

  updateTask(updatedTask: Task): void {
    this.tasks = this.tasks.map(task =>
      task.id === updatedTask.id ? { ...updatedTask } : task
    );
    this.saveTasks();
  }

  toggleTask(id: string): void {
    this.tasks = this.tasks.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    );
    this.saveTasks();
  }

  deleteTask(id: string): void {
    this.tasks = this.tasks.filter(task => task.id !== id);
    this.saveTasks();
  }

  private loadTasks(): Task[] {
    try {
      return JSON.parse(
        localStorage.getItem(this.storageKey) ?? '[]'
      ) as Task[];
    } catch {
      return [];
    }
  }

  private saveTasks(): void {
    localStorage.setItem(this.storageKey, JSON.stringify(this.tasks));
  }
}
