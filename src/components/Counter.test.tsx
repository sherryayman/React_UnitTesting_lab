import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect } from 'vitest';
import Counter from './Counter';

describe('Counter Component', () => {
  // Test 1: Initial render
  it('should render with initial count of 0', () => {
    render(<Counter />);
    const display = screen.getByTestId('count-display');
    expect(display).toHaveTextContent('0');
  });

  // Test 2: Increment button
  it('should increment count when Increment is clicked', async () => {
    const user = userEvent.setup();
    render(<Counter />);

    const incrementBtn = screen.getByRole('button', { name: /increment/i });
    await user.click(incrementBtn);

    expect(screen.getByTestId('count-display')).toHaveTextContent('1');
  });

  // Test 3: Decrement button
  it('should decrement count when Decrement is clicked', async () => {
    const user = userEvent.setup();
    render(<Counter />);

    await user.click(screen.getByRole('button', { name: /increment/i }));
    await user.click(screen.getByRole('button', { name: /increment/i }));
    expect(screen.getByTestId('count-display')).toHaveTextContent('2');

    await user.click(screen.getByRole('button', { name: /decrement/i }));
    expect(screen.getByTestId('count-display')).toHaveTextContent('1');
  });
});