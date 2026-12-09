import { render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import App from './App'

vi.mock('./components/Carlist', () => ({
  default: () => <div />,
}))

describe('App', () => {
  it('renders the Car Shop heading', () => {
    render(<App />)

    expect(screen.getByRole('heading', { name: 'Car Shop' })).toBeInTheDocument()
  })
})
