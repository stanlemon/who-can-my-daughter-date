import { act, screen } from '@testing-library/react'
import { afterEach, describe, it, expect, vi } from 'vitest'

describe('main', () => {
  afterEach(() => {
    document.body.innerHTML = ''
    vi.unstubAllGlobals()
  })

  it('shows the app in the root element of the page', async () => {
    // jsdom has no matchMedia, which the theme reads at startup
    vi.stubGlobal('matchMedia', () => ({
      matches: false,
      addEventListener: () => {},
      removeEventListener: () => {},
    }))
    document.body.innerHTML = '<div id="root"></div>'

    await act(() => import('./main'))

    const root = document.getElementById('root')
    expect(root).toContainElement(screen.getByRole('heading', { level: 1 }))
  })
})
