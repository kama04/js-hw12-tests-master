import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'
import { handleButtonClick, trackMousePosition, setupEventDelegation } from '../main'

// #1
describe('handleButtonClick', () => {
  beforeEach(() => {
    document.body.innerHTML = '<button id="btn"></button>'
    vi.spyOn(console, 'log').mockImplementation(() => {})
  })
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('should log message when button clicked', () => {
    handleButtonClick('btn', 'Clicked!')
    document.getElementById('btn').click()
    expect(console.log).toHaveBeenCalledWith('Clicked!')
  })
})
