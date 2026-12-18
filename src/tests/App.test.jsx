import { render } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import App from '../App.jsx'

describe('App', () => {
  it('renderiza sem quebrar', () => {
    const { container } = render(<App />)
    expect(container).toBeInTheDocument()
  })
})
