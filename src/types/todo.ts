export type Priority = 'high' | 'medium' | 'low';

export interface Todo {
  _id: string;
  title: string;
  completed: boolean;
  priority: Priority;
  dueDate: Date | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateTodoInput {
  title: string;
  priority?: Priority;
  dueDate?: Date | null;
}

export interface UpdateTodoInput {
  title?: string;
  completed?: boolean;
  priority?: Priority;
  dueDate?: Date | null;
}
