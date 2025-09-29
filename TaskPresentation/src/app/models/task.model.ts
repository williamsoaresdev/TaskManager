export enum TaskStatus {
  Pending = 0,
  InProgress = 1,
  Completed = 2
}

export interface TaskItem {
  id: number;
  title: string;
  description: string;
  dueDate?: Date | null;
  createdAt: Date;
  updatedAt: Date;
  status: TaskStatus;
}

export interface CreateTaskDto {
  title: string;
  description?: string;
  dueDate?: Date | null;
  status?: TaskStatus;
}

export interface UpdateTaskDto {
  title: string;
  description?: string;
  dueDate?: Date | null;
  status: TaskStatus;
}

export const TaskStatusLabels: Record<TaskStatus, string> = {
  [TaskStatus.Pending]: 'Pending',
  [TaskStatus.InProgress]: 'In Progress',
  [TaskStatus.Completed]: 'Completed'
};

export const TaskStatusColors: Record<TaskStatus, string> = {
  [TaskStatus.Pending]: '#fbbf24',
  [TaskStatus.InProgress]: '#3b82f6',
  [TaskStatus.Completed]: '#10b981'
};