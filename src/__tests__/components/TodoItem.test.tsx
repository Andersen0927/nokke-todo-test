import { render, screen, fireEvent } from '@testing-library/react';
import TodoItem from '@/components/TodoItem';
import { Todo } from '@/types/todo';

const mockTodo: Todo = {
  _id: '1',
  title: 'テストタスク',
  completed: false,
  priority: 'medium',
  dueDate: null,
  createdAt: new Date(),
  updatedAt: new Date(),
};

describe('TodoItem', () => {
  const mockOnToggle = jest.fn();
  const mockOnDelete = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('タスク名が表示される', () => {
    render(
      <TodoItem todo={mockTodo} onToggle={mockOnToggle} onDelete={mockOnDelete} />
    );

    expect(screen.getByText('テストタスク')).toBeInTheDocument();
  });

  it('優先度バッジが表示される', () => {
    render(
      <TodoItem todo={mockTodo} onToggle={mockOnToggle} onDelete={mockOnDelete} />
    );

    expect(screen.getByText('中')).toBeInTheDocument();
  });

  it('チェックボックスをクリックするとonToggleが呼ばれる', () => {
    render(
      <TodoItem todo={mockTodo} onToggle={mockOnToggle} onDelete={mockOnDelete} />
    );

    const checkbox = screen.getByRole('checkbox');
    fireEvent.click(checkbox);

    expect(mockOnToggle).toHaveBeenCalledWith('1', true);
  });

  it('削除ボタンをクリックするとonDeleteが呼ばれる', () => {
    render(
      <TodoItem todo={mockTodo} onToggle={mockOnToggle} onDelete={mockOnDelete} />
    );

    const deleteButton = screen.getByRole('button', { name: '削除' });
    fireEvent.click(deleteButton);

    expect(mockOnDelete).toHaveBeenCalledWith('1');
  });

  it('完了したタスクは取り消し線が表示される', () => {
    const completedTodo = { ...mockTodo, completed: true };
    render(
      <TodoItem
        todo={completedTodo}
        onToggle={mockOnToggle}
        onDelete={mockOnDelete}
      />
    );

    const title = screen.getByText('テストタスク');
    expect(title).toHaveClass('line-through');
  });

  it('期限が設定されている場合、期限が表示される', () => {
    const todoWithDueDate = {
      ...mockTodo,
      dueDate: new Date('2025-12-31'),
    };
    render(
      <TodoItem
        todo={todoWithDueDate}
        onToggle={mockOnToggle}
        onDelete={mockOnDelete}
      />
    );

    expect(screen.getByText(/期限:/)).toBeInTheDocument();
  });

  it('高優先度のバッジが正しく表示される', () => {
    const highPriorityTodo = { ...mockTodo, priority: 'high' as const };
    render(
      <TodoItem
        todo={highPriorityTodo}
        onToggle={mockOnToggle}
        onDelete={mockOnDelete}
      />
    );

    expect(screen.getByText('高')).toBeInTheDocument();
  });

  it('低優先度のバッジが正しく表示される', () => {
    const lowPriorityTodo = { ...mockTodo, priority: 'low' as const };
    render(
      <TodoItem
        todo={lowPriorityTodo}
        onToggle={mockOnToggle}
        onDelete={mockOnDelete}
      />
    );

    expect(screen.getByText('低')).toBeInTheDocument();
  });
});
