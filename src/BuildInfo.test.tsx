import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import BuildInfo from './BuildInfo'

afterEach(cleanup)

describe('BuildInfo', () => {
  it('shows the given build date', () => {
    render(<BuildInfo date="2026-01-02T03:04:05.000Z" />)
    expect(screen.getByText('Built 2026-01-02T03:04:05.000Z')).toBeTruthy()
  })

  it('defaults to the build-time constant', () => {
    render(<BuildInfo />)
    expect(screen.getByText(/^Built \d{4}-\d{2}-\d{2}T/)).toBeTruthy()
  })
})
