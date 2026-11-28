import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import App from './App'

beforeEach(() => {
  window.localStorage.clear()
  delete document.documentElement.dataset.theme
})

afterEach(cleanup)

describe('ThemeToggle', () => {
  it('toggles data-theme on the html element', () => {
    render(<App />)
    const html = document.documentElement
    expect(html.getAttribute('data-theme')).toBe('light')

    fireEvent.click(screen.getByRole('button', { name: 'Dark mode' }))
    expect(html.getAttribute('data-theme')).toBe('dark')

    fireEvent.click(screen.getByRole('button', { name: 'Light mode' }))
    expect(html.getAttribute('data-theme')).toBe('light')
  })

  it('persists the choice in localStorage', () => {
    render(<App />)
    fireEvent.click(screen.getByRole('button', { name: 'Dark mode' }))
    expect(window.localStorage.getItem('theme')).toBe('dark')
  })

  it('restores a stored theme', () => {
    window.localStorage.setItem('theme', 'dark')
    render(<App />)
    expect(document.documentElement.getAttribute('data-theme')).toBe('dark')
    expect(screen.getByRole('button', { name: 'Light mode' })).toBeTruthy()
  })
})
