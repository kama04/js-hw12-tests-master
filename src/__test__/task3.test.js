import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'
import { handleButtonClick, trackMousePosition, setupEventDelegation } from '../main'

// #3
describe('setupEventDelegation', () => {
    beforeEach(() => {
      document.body.innerHTML = `
        <ul id="testList">
          <li>One</li>
          <li>Two</li>
        </ul>`
      vi.spyOn(console, 'log').mockImplementation(() => {})
    })
    afterEach(() => {
      vi.restoreAllMocks()
    })
  
    it('should log clicked item text', () => {
      setupEventDelegation('#testList')
      const li = document.querySelector('li')
      li.click()
      expect(console.log).toHaveBeenCalledWith('Item clicked: One')
    })
  })