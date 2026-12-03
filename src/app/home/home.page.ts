import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AlertController, ToastController } from '@ionic/angular';
import {
  IonButton,
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardTitle,
  IonCheckbox,
  IonCol,
  IonContent,
  IonGrid,
  IonHeader,
  IonInput,
  IonItem,
  IonLabel,
  IonList,
  IonRow,
  IonSearchbar,
  IonSelect,
  IonSelectOption,
  IonTitle,
  IonToolbar,
} from '@ionic/angular';
import { CommonModule } from '@angular/common';
import {
  Priority,
  Task,
  TaskFilter,
  TaskService,
} from '../services/task';

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  standalone: true,
  imports: [
    FormsModule,
    CommonModule,
    IonButton,
    IonCard,
    IonCardContent,
    IonCardHeader,
    IonCardTitle,
    IonCheckbox,
    IonCol,
    IonContent,
    IonGrid,
    IonHeader,
    IonInput,
    IonItem,
    IonLabel,
    IonList,
    IonRow,
    IonSearchbar,
    IonSelect,
    IonSelectOption,
    IonTitle,
    IonToolbar,
  ],
})
export class HomePage {
  title = '';
  subject = '';
  dueDate = '';
  priority: Priority = 'Medium';

  searchText = '';
  filter: TaskFilter = 'All';
  editingId: string | null = null;

  constructor(
    public taskService: TaskService,
    private alertController: AlertController,
    private toastController: ToastController
  ) {}

  get tasks(): Task[] {
    const search = this.searchText.trim().toLowerCase();

    return this.taskService.getTasks()
      .filter(task => {
        const matchesSearch =
          !search ||
          task.title.toLowerCase().includes(search) ||
          task.subject.toLowerCase().includes(search);

        let matchesFilter = true;
        if (this.filter === 'Pending') matchesFilter = !task.completed;
        if (this.filter === 'Completed') matchesFilter = task.completed;
        if (this.filter === 'Overdue') {
          matchesFilter = !task.completed && this.isOverdue(task);
        }

        return matchesSearch && matchesFilter;
      })
      .sort((a, b) => a.dueDate.localeCompare(b.dueDate));
  }

  get allTasks(): Task[] {
    return this.taskService.getTasks();
  }

  get pendingCount(): number {
    return this.allTasks.filter(task => !task.completed).length;
  }

  get completedCount(): number {
    return this.allTasks.filter(task => task.completed).length;
  }

  get overdueCount(): number {
    return this.allTasks.filter(
      task => !task.completed && this.isOverdue(task)
    ).length;
  }

  async saveTask(): Promise<void> {
    const cleanTitle = this.title.trim();
    const cleanSubject = this.subject.trim();

    if (!cleanTitle || !cleanSubject || !this.dueDate) {
      await this.showToast('Enter a task, subject, and due date.');
      return;
    }

    if (this.editingId) {
      const existing = this.allTasks.find(task => task.id === this.editingId);
      if (existing) {
        this.taskService.updateTask({
          ...existing,
          title: cleanTitle,
          subject: cleanSubject,
          dueDate: this.dueDate,
          priority: this.priority,
        });
      }
      await this.showToast('Task updated.');
    } else {
      this.taskService.addTask({
        title: cleanTitle,
        subject: cleanSubject,
        dueDate: this.dueDate,
        priority: this.priority,
      });
      await this.showToast('Task added.');
    }

    this.resetForm();
  }

  editTask(task: Task): void {
    this.editingId = task.id;
    this.title = task.title;
    this.subject = task.subject;
    this.dueDate = task.dueDate;
    this.priority = task.priority;
  }

  cancelEdit(): void {
    this.resetForm();
  }

  toggleTask(task: Task): void {
    this.taskService.toggleTask(task.id);
  }

  async confirmDelete(task: Task): Promise<void> {
    const alert = await this.alertController.create({
      header: 'Delete task?',
      message: `Delete “${task.title}”?`,
      buttons: [
        { text: 'Cancel', role: 'cancel' },
        {
          text: 'Delete',
          role: 'destructive',
          handler: async () => {
            this.taskService.deleteTask(task.id);
            if (this.editingId === task.id) this.resetForm();
            await this.showToast('Task deleted.');
          },
        },
      ],
    });

    await alert.present();
  }

  isOverdue(task: Task): boolean {
    const today = new Date().toISOString().slice(0, 10);
    return task.dueDate < today;
  }

  private resetForm(): void {
    this.title = '';
    this.subject = '';
    this.dueDate = '';
    this.priority = 'Medium';
    this.editingId = null;
  }

  private async showToast(message: string): Promise<void> {
    const toast = await this.toastController.create({
      message,
      duration: 1800,
      position: 'bottom',
    });
    await toast.present();
  }
}
