import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import App from './App'
import Footer, { REPO_URL } from './Footer'

afterEach(cleanup)

describe('Footer', () => {
  it('links to the repository', () => {
    render(<Footer />)
    const link = screen.getByRole('link', { name: 'Source on GitHub' })
    expect(link.getAttribute('href')).toBe(REPO_URL)
    expect(REPO_URL).toBe('https://github.com/hamchowderr/autopilot-ship-test')
  })

  it('renders as contentinfo inside App', () => {
    render(<App />)
    const footer = screen.getByRole('contentinfo')
    expect(footer.textContent).toContain('Autopilot Ship Test')
  })
})
