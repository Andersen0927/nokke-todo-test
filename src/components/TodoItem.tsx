'use client';

import { Todo } from '@/types/todo';
import PriorityBadge from './PriorityBadge';

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: string, completed: boolean) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
}

export default function TodoItem({ todo, onToggle, onDelete }: TodoItemProps) {
  const formatDate = (date: Date | null) => {
    if (!date) return null;
    return new Date(date).toLocaleDateString('ja-JP');
  };

  const isOverdue = () => {
    if (!todo.dueDate || todo.completed) return false;
    return new Date(todo.dueDate) < new Date(new Date().setHours(0, 0, 0, 0));
  };

  return (
    <div
      className={`group relative flex items-center gap-4 p-5 bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-white/20 hover:shadow-xl hover:scale-[1.01] transition-all duration-300 ${
        todo.completed ? 'opacity-60' : ''
      }`}
    >
      <div className="relative">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo._id, !todo.completed)}
          className="peer sr-only"
          id={`todo-${todo._id}`}
        />
        <label
          htmlFor={`todo-${todo._id}`}
          className={`flex items-center justify-center w-6 h-6 rounded-full border-2 cursor-pointer transition-all duration-200 ${
            todo.completed
              ? 'bg-gradient-to-r from-indigo-500 to-purple-600 border-transparent'
              : 'border-gray-300 hover:border-indigo-400'
          }`}
        >
          {todo.completed && (
            <svg className="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
            </svg>
          )}
        </label>
      </div>

      <div className="flex-1 min-w-0">
        <p
          className={`text-gray-800 font-medium text-lg transition-all duration-200 ${
            todo.completed ? 'line-through text-gray-400' : ''
          }`}
        >
          {todo.title}
        </p>
        {todo.dueDate && (
          <div className="flex items-center gap-1.5 mt-1">
            <svg className={`w-4 h-4 ${isOverdue() ? 'text-red-500' : 'text-gray-400'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <span
              className={`text-sm ${
                isOverdue() ? 'text-red-500 font-semibold' : 'text-gray-500'
              }`}
            >
              {formatDate(todo.dueDate)}
              {isOverdue() && (
                <span className="ml-2 px-2 py-0.5 bg-red-100 text-red-600 rounded-full text-xs">
                  期限切れ
                </span>
              )}
            </span>
          </div>
        )}
      </div>

      <PriorityBadge priority={todo.priority} />

      <button
        onClick={() => onDelete(todo._id)}
        className="opacity-0 group-hover:opacity-100 p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all duration-200"
        aria-label="削除"
      >
        <svg
          className="w-5 h-5"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
          />
        </svg>
      </button>
    </div>
  );
}
