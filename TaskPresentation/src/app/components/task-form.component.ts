import { Component, EventEmitter, Input, Output, OnInit } from '@angular/core';
import { TaskItem, CreateTaskDto, TaskStatus } from '../models/task.model';

@Component({
  selector: 'app-task-form',
  template: `
    <form (ngSubmit)="onSubmit()" #taskForm="ngForm" class="task-form">
      <div class="form-group">
        <label for="title">Title *</label>
        <input 
          type="text" 
          id="title" 
          name="title" 
          [(ngModel)]="formData.title"
          required
          maxlength="200"
          placeholder="Enter task title"
          class="form-control"
          #titleInput="ngModel">
        <div class="error-message" *ngIf="titleInput.invalid && titleInput.touched">
          <span *ngIf="titleInput.errors?.['required']">Title is required</span>
          <span *ngIf="titleInput.errors?.['maxlength']">Title cannot exceed 200 characters</span>
        </div>
      </div>

      <div class="form-group">
        <label for="description">Description</label>
        <textarea 
          id="description" 
          name="description" 
          [(ngModel)]="formData.description"
          maxlength="1000"
          placeholder="Enter task description (optional)"
          class="form-control"
          rows="3"
          #descriptionInput="ngModel">
        </textarea>
        <div class="error-message" *ngIf="descriptionInput.invalid && descriptionInput.touched">
          <span *ngIf="descriptionInput.errors?.['maxlength']">Description cannot exceed 1000 characters</span>
        </div>
      </div>

      <div class="form-group">
        <label for="dueDate">Due Date</label>
        <input 
          type="datetime-local" 
          id="dueDate" 
          name="dueDate" 
          [(ngModel)]="dueDateString"
          class="form-control">
      </div>

      <div class="form-group">
        <label for="status">Status</label>
        <select 
          id="status" 
          name="status" 
          [(ngModel)]="formData.status"
          class="form-control">
          <option [value]="TaskStatus.Pending">Pending</option>
          <option [value]="TaskStatus.InProgress">In Progress</option>
          <option [value]="TaskStatus.Completed">Completed</option>
        </select>
      </div>

      <div class="form-actions">
        <button type="button" class="btn btn-secondary" (click)="onCancel()">
          Cancel
        </button>
        <button type="submit" class="btn btn-primary" [disabled]="!taskForm.form.valid">
          {{ isEditing ? 'Update' : 'Create' }} Task
        </button>
      </div>
    </form>
  `,
  styles: [`
    .task-form {
      max-width: 100%;
    }

    .form-group {
      margin-bottom: 20px;
    }

    .form-group label {
      display: block;
      margin-bottom: 5px;
      font-weight: 500;
      color: #374151;
    }

    .form-control {
      width: 100%;
      padding: 10px 12px;
      border: 1px solid #d1d5db;
      border-radius: 5px;
      font-size: 14px;
      transition: border-color 0.3s ease;
      box-sizing: border-box;
    }

    .form-control:focus {
      outline: none;
      border-color: #667eea;
      box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
    }

    .form-control.ng-invalid.ng-touched {
      border-color: #ef4444;
    }

    .error-message {
      color: #ef4444;
      font-size: 12px;
      margin-top: 5px;
    }

    .form-actions {
      display: flex;
      gap: 10px;
      justify-content: flex-end;
      margin-top: 30px;
    }

    .btn {
      padding: 10px 20px;
      border: none;
      border-radius: 5px;
      cursor: pointer;
      font-weight: 500;
      transition: all 0.3s ease;
    }

    .btn:disabled {
      opacity: 0.6;
      cursor: not-allowed;
    }

    .btn-primary {
      background: #667eea;
      color: white;
    }

    .btn-primary:hover:not(:disabled) {
      background: #5a6fd8;
    }

    .btn-secondary {
      background: #6b7280;
      color: white;
    }

    .btn-secondary:hover {
      background: #4b5563;
    }

    textarea.form-control {
      resize: vertical;
      min-height: 80px;
    }
  `]
})
export class TaskFormComponent implements OnInit {
  @Input() task?: TaskItem;
  @Output() taskSubmitted = new EventEmitter<CreateTaskDto>();
  @Output() formCanceled = new EventEmitter<void>();

  formData: CreateTaskDto = {
    title: '',
    description: '',
    dueDate: null,
    status: TaskStatus.Pending
  };

  dueDateString = '';
  TaskStatus = TaskStatus;

  get isEditing(): boolean {
    return !!this.task;
  }

  ngOnInit() {
    if (this.task) {
      this.formData = {
        title: this.task.title,
        description: this.task.description || '',
        dueDate: this.task.dueDate,
        status: this.task.status
      };

      if (this.task.dueDate) {
        this.dueDateString = this.formatDateForInput(this.task.dueDate);
      }
    }
  }

  onSubmit() {
    if (this.dueDateString) {
      this.formData.dueDate = new Date(this.dueDateString);
    } else {
      this.formData.dueDate = null;
    }

    this.taskSubmitted.emit({ ...this.formData });
    this.resetForm();
  }

  onCancel() {
    this.resetForm();
    this.formCanceled.emit();
  }

  private resetForm() {
    this.formData = {
      title: '',
      description: '',
      dueDate: null,
      status: TaskStatus.Pending
    };
    this.dueDateString = '';
  }

  private formatDateForInput(date: Date): string {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    
    return `${year}-${month}-${day}T${hours}:${minutes}`;
  }
}