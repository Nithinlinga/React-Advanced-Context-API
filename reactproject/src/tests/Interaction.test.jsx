import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { test, expect, vi } from 'vitest';
import Interaction from '../components/Interaction';

test('renders the login form', () => {
  render(<Interaction onSubmit={vi.fn()} />);
  // ⬇️ Get the first element from the array of matches
  const emailInput = screen.getAllByLabelText(/email/i)[0];
  const passwordInput = screen.getAllByLabelText(/password/i)[0];
  const submitButton = screen.getAllByText(/submit/i)[0];

  expect(emailInput).toBeInTheDocument();
  expect(passwordInput).toBeInTheDocument();
  expect(submitButton).toBeInTheDocument();
});

test('shows error when email & password not entered', async () => {
  render(<Interaction onSubmit={vi.fn()} />);
  // ⬇️ Get the first button from the array of matches
  const submitButton = screen.getAllByText(/submit/i)[0];
  fireEvent.click(submitButton);

  // Since error messages also appear twice, we check for the first one.
  expect(await screen.findAllByText('Email is required')).toHaveLength(2);
  expect(await screen.findAllByText('Password is required')).toHaveLength(2);
});

test('shows error when email is invalid', async () => {
  render(<Interaction onSubmit={vi.fn()} />);

  // ⬇️ Get the first input from the array of matches
  const emailInput = screen.getAllByLabelText(/email/i)[0];
  fireEvent.change(emailInput, { target: { value: 'invalid-email' } });

  // ⬇️ Get the first button from the array of matches
  const submitButton = screen.getAllByText(/submit/i)[0];
  fireEvent.click(submitButton);

  // Check that the error message appears
  expect(await screen.findAllByText('Invalid email format')).toHaveLength(2);
});