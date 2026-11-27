import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import App from './App'
import { greeting } from './greeting'

afterEach(cleanup)

describe('App', () => {
  it('greets by name', () => {
    expect(greeting('Ada')).toBe('Hello, Ada')
  })

  it('renders the heading', () => {
    render(<App />)
    expect(screen.getByRole('heading', { name: 'Autopilot Ship Test' })).toBeTruthy()
  })
})

