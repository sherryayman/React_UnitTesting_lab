import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect } from 'vitest';
import UserForm from './UserForm';

describe('UserForm Component', () => {
  // Test 1: Input typing
  it('should update input values when user types', async () => {
    const user = userEvent.setup();
    render(<UserForm />);

    const usernameInput = screen.getByRole('textbox', { name: /username/i });
    await user.type(usernameInput, 'ahmed123');

    expect(usernameInput).toHaveValue('ahmed123');
  });

  // Test 2: Password validation
  it('should show error when password is less than 6 characters', async () => {
    const user = userEvent.setup();
    render(<UserForm />);

    const passwordInput = screen.getByLabelText(/password/i);
    await user.type(passwordInput, '123');

    expect(
      screen.getByText(/password must be at least 6 characters/i)
    ).toBeInTheDocument();
  });

  // Test 3: Submit button disabled initially
  it('should disable submit button initially', () => {
    render(<UserForm />);
    const submitBtn = screen.getByRole('button', { name: /submit/i });
    expect(submitBtn).toBeDisabled();
  });

  // Test 4: Submit button enabled when valid
  it('should enable submit button when all fields are valid', async () => {
    const user = userEvent.setup();
    render(<UserForm />);

    await user.type(
      screen.getByRole('textbox', { name: /username/i }),
      'ahmed'
    );
    await user.type(screen.getByLabelText(/email/i), 'ahmed@test.com');
    await user.type(screen.getByLabelText(/password/i), 'password123');

    const submitBtn = screen.getByRole('button', { name: /submit/i });
    expect(submitBtn).not.toBeDisabled();
  });
});