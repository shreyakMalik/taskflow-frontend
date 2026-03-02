import { describe, test, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Login from '../pages/Login'

describe('Login Page Automation Test', () => {
  test('shows error when fields are empty', async () => {
    render(<Login />)

    const button = screen.getByRole('button', { name: /login/i })
    await userEvent.click(button)

    expect(
      screen.getByText(/email and password are required/i)
    ).toBeInTheDocument()
  })

  test('accepts email and password input', async () => {
    render(<Login />)

    await userEvent.type(
      screen.getByTestId('email-input'),
      'test@example.com'
    )
    await userEvent.type(
      screen.getByTestId('password-input'),
      'password123'
    )

    expect(screen.getByTestId('email-input')).toHaveValue('test@example.com')
    expect(screen.getByTestId('password-input')).toHaveValue('password123')
  })
})