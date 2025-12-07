import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import TodoForm from '@/components/TodoForm';

describe('TodoForm', () => {
  const mockOnSubmit = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
    mockOnSubmit.mockResolvedValue(undefined);
  });

  it('フォームが正しくレンダリングされる', () => {
    render(<TodoForm onSubmit={mockOnSubmit} />);

    expect(screen.getByLabelText('タスク名')).toBeInTheDocument();
    expect(screen.getByLabelText('優先度')).toBeInTheDocument();
    expect(screen.getByLabelText('期限')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: '追加' })).toBeInTheDocument();
  });

  it('タスク名が空の場合、追加ボタンが無効になる', () => {
    render(<TodoForm onSubmit={mockOnSubmit} />);

    const submitButton = screen.getByRole('button', { name: '追加' });
    expect(submitButton).toBeDisabled();
  });

  it('タスク名を入力すると追加ボタンが有効になる', () => {
    render(<TodoForm onSubmit={mockOnSubmit} />);

    const input = screen.getByLabelText('タスク名');
    fireEvent.change(input, { target: { value: 'テストタスク' } });

    const submitButton = screen.getByRole('button', { name: '追加' });
    expect(submitButton).not.toBeDisabled();
  });

  it('フォームを送信するとonSubmitが呼ばれる', async () => {
    render(<TodoForm onSubmit={mockOnSubmit} />);

    const input = screen.getByLabelText('タスク名');
    fireEvent.change(input, { target: { value: 'テストタスク' } });

    const submitButton = screen.getByRole('button', { name: '追加' });
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(mockOnSubmit).toHaveBeenCalledWith({
        title: 'テストタスク',
        priority: 'medium',
        dueDate: null,
      });
    });
  });

  it('送信後にフォームがクリアされる', async () => {
    render(<TodoForm onSubmit={mockOnSubmit} />);

    const input = screen.getByLabelText('タスク名');
    fireEvent.change(input, { target: { value: 'テストタスク' } });

    const submitButton = screen.getByRole('button', { name: '追加' });
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(input).toHaveValue('');
    });
  });

  it('優先度を変更できる', () => {
    render(<TodoForm onSubmit={mockOnSubmit} />);

    const prioritySelect = screen.getByLabelText('優先度');
    fireEvent.change(prioritySelect, { target: { value: 'high' } });

    expect(prioritySelect).toHaveValue('high');
  });

  it('期限を設定できる', () => {
    render(<TodoForm onSubmit={mockOnSubmit} />);

    const dueDateInput = screen.getByLabelText('期限');
    fireEvent.change(dueDateInput, { target: { value: '2025-12-31' } });

    expect(dueDateInput).toHaveValue('2025-12-31');
  });

  it('優先度と期限を含めて送信される', async () => {
    render(<TodoForm onSubmit={mockOnSubmit} />);

    const input = screen.getByLabelText('タスク名');
    fireEvent.change(input, { target: { value: 'テストタスク' } });

    const prioritySelect = screen.getByLabelText('優先度');
    fireEvent.change(prioritySelect, { target: { value: 'high' } });

    const dueDateInput = screen.getByLabelText('期限');
    fireEvent.change(dueDateInput, { target: { value: '2025-12-31' } });

    const submitButton = screen.getByRole('button', { name: '追加' });
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(mockOnSubmit).toHaveBeenCalledWith({
        title: 'テストタスク',
        priority: 'high',
        dueDate: new Date('2025-12-31'),
      });
    });
  });
});
