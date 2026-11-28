import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import App from './App'
import { greeting } from './greeting'

afterEach(cleanup)

describe('App', () => {
  it('greets by name', () => {
    expect(greeting('Ada')).toBe('Hello, Ada')
  })

  it('renders the home heading at /', () => {
    render(<App path="/" />)
    expect(screen.getByRole('heading', { name: 'Autopilot Ship Test' })).toBeTruthy()
    expect(screen.queryByRole('heading', { name: 'About' })).toBeNull()
  })

  it('renders the About heading at /about', () => {
    render(<App path="/about" />)
    expect(screen.getByRole('heading', { name: 'About' })).toBeTruthy()
    expect(screen.queryByRole('heading', { name: 'Autopilot Ship Test' })).toBeNull()
  })

  it('reads window.location.pathname by default', () => {
    window.history.pushState({}, '', '/about')
    render(<App />)
    expect(screen.getByRole('heading', { name: 'About' })).toBeTruthy()
    window.history.pushState({}, '', '/')
  })

  it('links between the two views', () => {
    render(<App path="/" />)
    expect(screen.getByRole('link', { name: 'Home' }).getAttribute('href')).toBe('/')
    expect(screen.getByRole('link', { name: 'About' }).getAttribute('href')).toBe('/about')
  })
})
