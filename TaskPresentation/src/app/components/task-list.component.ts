import { Component, OnInit } from '@angular/core';
import { TaskService } from '../services/task.service';
import { TaskItem, TaskStatus, TaskStatusLabels, CreateTaskDto } from '../models/task.model';

@Component({
  selector: 'app-task-list',
  template: `
    <div class="task-list-container">
      <div class="task-actions">
        <button class="btn btn-primary" (click)="showAddForm = !showAddForm">
          {{ showAddForm ? 'Cancel' : 'Add Task' }}
        </button>
      </div>

      <!-- Formulário de adição -->
      <div class="add-task-form" *ngIf="showAddForm">
        <app-task-form (taskSubmitted)="onTaskAdded($event)" (formCanceled)="showAddForm = false"></app-task-form>
      </div>

      <!-- Loading e mensagens de erro -->
      <div class="loading" *ngIf="loading">Loading tasks...</div>
      <div class="error" *ngIf="error">{{ error }}</div>

      <!-- Lista de tarefas -->
      <div class="tasks-grid" *ngIf="!loading && !error">
        <div class="task-card" *ngFor="let task of tasks" [class.completed]="task.status === TaskStatus.Completed">
          <div class="task-header">
            <h3>{{ task.title }}</h3>
            <span class="task-status" [style.background-color]="getStatusColor(task.status)">
              {{ getStatusLabel(task.status) }}
            </span>
          </div>
          
          <p class="task-description" *ngIf="task.description">{{ task.description }}</p>
          
          <div class="task-dates">
            <small *ngIf="task.dueDate">
              <strong>Due Date:</strong> {{ formatDate(task.dueDate) }}
            </small>
            <small>
              <strong>Created:</strong> {{ formatDate(task.createdAt) }}
            </small>
          </div>

          <div class="task-actions-card">
            <select class="status-select" [value]="task.status" (change)="onStatusChange(task, $event)">
              <option [value]="TaskStatus.Pending">Pending</option>
              <option [value]="TaskStatus.InProgress">In Progress</option>
              <option [value]="TaskStatus.Completed">Completed</option>
            </select>
            
            <button class="btn btn-edit" (click)="editTask(task)">Edit</button>
            <button class="btn btn-delete" (click)="deleteTask(task.id)">Delete</button>
          </div>
        </div>

        <div class="no-tasks" *ngIf="tasks.length === 0">
          <p>No tasks found. How about adding a new one?</p>
        </div>
      </div>

      <!-- Modal de edição -->
      <div class="modal-overlay" *ngIf="editingTask" (click)="closeEditModal()">
        <div class="modal-content" (click)="$event.stopPropagation()">
          <h2>Edit Task</h2>
          <app-task-form 
            [task]="editingTask" 
            (taskSubmitted)="onTaskUpdated($event)" 
            (formCanceled)="closeEditModal()">
          </app-task-form>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .task-list-container {
      background: white;
      border-radius: 10px;
      padding: 30px;
      box-shadow: 0 10px 30px rgba(0,0,0,0.1);
    }

    .task-actions {
      margin-bottom: 20px;
      text-align: center;
    }

    .btn {
      padding: 10px 20px;
      border: none;
      border-radius: 5px;
      cursor: pointer;
      font-weight: 500;
      transition: all 0.3s ease;
    }

    .btn-primary {
      background: #667eea;
      color: white;
    }

    .btn-primary:hover {
      background: #5a6fd8;
    }

    .btn-edit {
      background: #fbbf24;
      color: white;
      margin-right: 5px;
    }

    .btn-delete {
      background: #ef4444;
      color: white;
    }

    .btn-edit:hover {
      background: #f59e0b;
    }

    .btn-delete:hover {
      background: #dc2626;
    }

    .add-task-form {
      background: #f8fafc;
      padding: 20px;
      border-radius: 8px;
      margin-bottom: 20px;
    }

    .loading, .error {
      text-align: center;
      padding: 20px;
      font-size: 1.1rem;
    }

    .error {
      color: #ef4444;
      background: #fef2f2;
      border: 1px solid #fecaca;
      border-radius: 5px;
    }

    .tasks-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
      gap: 20px;
    }

    .task-card {
      background: white;
      border: 1px solid #e5e7eb;
      border-radius: 8px;
      padding: 20px;
      transition: all 0.3s ease;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
    }

    .task-card:hover {
      transform: translateY(-2px);
      box-shadow: 0 4px 12px rgba(0,0,0,0.15);
    }

    .task-card.completed {
      opacity: 0.7;
      background: #f0fdf4;
    }

    .task-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 15px;
    }

    .task-header h3 {
      margin: 0;
      color: #1f2937;
      font-size: 1.1rem;
    }

    .task-status {
      padding: 4px 8px;
      border-radius: 4px;
      color: white;
      font-size: 0.8rem;
      font-weight: 500;
    }

    .task-description {
      color: #6b7280;
      margin-bottom: 15px;
      line-height: 1.5;
    }

    .task-dates {
      margin-bottom: 15px;
    }

    .task-dates small {
      display: block;
      color: #9ca3af;
      margin-bottom: 5px;
    }

    .task-actions-card {
      display: flex;
      gap: 10px;
      align-items: center;
      flex-wrap: wrap;
    }

    .status-select {
      padding: 5px 10px;
      border: 1px solid #d1d5db;
      border-radius: 4px;
      background: white;
      flex: 1;
      min-width: 120px;
    }

    .no-tasks {
      grid-column: 1 / -1;
      text-align: center;
      color: #6b7280;
      font-style: italic;
      padding: 40px;
    }

    .modal-overlay {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: rgba(0,0,0,0.5);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 1000;
    }

    .modal-content {
      background: white;
      padding: 30px;
      border-radius: 10px;
      max-width: 500px;
      width: 90%;
      max-height: 90vh;
      overflow-y: auto;
    }

    .modal-content h2 {
      margin-top: 0;
      color: #1f2937;
    }
  `]
})
export class TaskListComponent implements OnInit {
  tasks: TaskItem[] = [];
  loading = false;
  error = '';
  showAddForm = false;
  editingTask: TaskItem | null = null;
  TaskStatus = TaskStatus;

  constructor(private taskService: TaskService) {}

  ngOnInit() {
    this.loadTasks();
  }

  loadTasks() {
    this.loading = true;
    this.error = '';
    
    this.taskService.getAllTasks().subscribe({
      next: (tasks: TaskItem[]) => {
        this.tasks = tasks;
        this.loading = false;
      },
      error: (error) => {
        this.error = error;
        this.loading = false;
      }
    });
  }

  onTaskAdded(taskDto: CreateTaskDto) {
    this.taskService.createTask(taskDto).subscribe({
      next: (task: TaskItem) => {
        this.tasks.unshift(task);
        this.showAddForm = false;
      },
      error: (error: string) => {
        this.error = error;
      }
    });
  }

  onTaskUpdated(taskDto: CreateTaskDto) {
    if (!this.editingTask) return;

    const updateDto = {
      ...taskDto,
      status: taskDto.status || TaskStatus.Pending
    };

    this.taskService.updateTask(this.editingTask.id, updateDto).subscribe({
      next: (updatedTask) => {
        const index = this.tasks.findIndex(t => t.id === updatedTask.id);
        if (index !== -1) {
          this.tasks[index] = updatedTask;
        }
        this.closeEditModal();
      },
      error: (error: string) => {
        this.error = error;
      }
    });
  }

  onStatusChange(task: TaskItem, event: any) {
    const newStatus = parseInt(event.target.value) as TaskStatus;
    
    const updateDto = {
      title: task.title,
      description: task.description,
      dueDate: task.dueDate,
      status: newStatus
    };

    this.taskService.updateTask(task.id, updateDto).subscribe({
      next: (updatedTask: TaskItem) => {
        const index = this.tasks.findIndex(t => t.id === task.id);
        if (index !== -1) {
          this.tasks[index] = updatedTask;
        }
      },
      error: (error: string) => {
        this.error = error;
        // Reverter a mudança visual
        event.target.value = task.status;
      }
    });
  }

  editTask(task: TaskItem) {
    this.editingTask = { ...task };
  }

  closeEditModal() {
    this.editingTask = null;
  }

  deleteTask(id: number) {
    if (confirm('Are you sure you want to delete this task?')) {
      this.taskService.deleteTask(id).subscribe({
        next: () => {
          this.tasks = this.tasks.filter(t => t.id !== id);
        },
        error: (error: string) => {
          this.error = error;
        }
      });
    }
  }

  getStatusLabel(status: TaskStatus): string {
    return TaskStatusLabels[status];
  }

  getStatusColor(status: TaskStatus): string {
    const colors = {
      [TaskStatus.Pending]: '#fbbf24',
      [TaskStatus.InProgress]: '#3b82f6',
      [TaskStatus.Completed]: '#10b981'
    };
    return colors[status];
  }

  formatDate(date: Date): string {
    return new Intl.DateTimeFormat('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(date);
  }
}