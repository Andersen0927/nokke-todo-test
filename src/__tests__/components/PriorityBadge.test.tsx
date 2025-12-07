import { render, screen } from '@testing-library/react';
import PriorityBadge from '@/components/PriorityBadge';

describe('PriorityBadge', () => {
  it('高優先度の場合「高」と表示される', () => {
    render(<PriorityBadge priority="high" />);
    expect(screen.getByText('高')).toBeInTheDocument();
  });

  it('中優先度の場合「中」と表示される', () => {
    render(<PriorityBadge priority="medium" />);
    expect(screen.getByText('中')).toBeInTheDocument();
  });

  it('低優先度の場合「低」と表示される', () => {
    render(<PriorityBadge priority="low" />);
    expect(screen.getByText('低')).toBeInTheDocument();
  });

  it('高優先度は赤系のスタイルが適用される', () => {
    render(<PriorityBadge priority="high" />);
    const badge = screen.getByText('高');
    expect(badge).toHaveClass('bg-red-100', 'text-red-800');
  });

  it('中優先度は黄色系のスタイルが適用される', () => {
    render(<PriorityBadge priority="medium" />);
    const badge = screen.getByText('中');
    expect(badge).toHaveClass('bg-yellow-100', 'text-yellow-800');
  });

  it('低優先度は緑系のスタイルが適用される', () => {
    render(<PriorityBadge priority="low" />);
    const badge = screen.getByText('低');
    expect(badge).toHaveClass('bg-green-100', 'text-green-800');
  });
});
