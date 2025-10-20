import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'
import { handleButtonClick, trackMousePosition, setupEventDelegation } from '../main'

// #2
describe('trackMousePosition', () => {
    beforeEach(() => {
      vi.spyOn(console, 'log').mockImplementation(() => {})
    })
    afterEach(() => {
      vi.restoreAllMocks()
    })
  
    it('should log coordinates when mouse moves', () => {
      trackMousePosition()
      const event = new MouseEvent('mousemove', { clientX: 42, clientY: 99 })
      document.dispatchEvent(event)
      expect(console.log).toHaveBeenCalledWith('Mouse X: 42, Mouse Y: 99')
    })
  })