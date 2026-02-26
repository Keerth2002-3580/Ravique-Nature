import { useState, useCallback } from 'react'

let toastId = 0

export const useToast = () => {
  const [toasts, setToasts] = useState([])

  const showToast = useCallback((message, type = 'success') => {
    const id = toastId++
    const toast = { id, message, type }
    
    setToasts(prev => [...prev, toast])
    
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id))
    }, 3000)
  }, [])

  const removeToast = useCallback((id) => {
    setToasts(prev => prev.filter(t => t.id !== id))
  }, [])

  return { toasts, showToast, removeToast }
}

// Global toast instance
let globalShowToast = null

export const setGlobalToast = (showToast) => {
  globalShowToast = showToast
}

export const toast = {
  success: (message) => globalShowToast?.(message, 'success'),
  error: (message) => globalShowToast?.(message, 'error'),
  info: (message) => globalShowToast?.(message, 'info')
}
