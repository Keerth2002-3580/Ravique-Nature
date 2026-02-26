import { useEffect } from 'react'
import { CheckCircle2, XCircle, Info, X } from 'lucide-react'
import { useToast, setGlobalToast } from '../hooks/useToast'

const Toast = () => {
  const { toasts, showToast, removeToast } = useToast()

  useEffect(() => {
    setGlobalToast(showToast)
  }, [showToast])

  const getIcon = (type) => {
    switch (type) {
      case 'success': return <CheckCircle2 className="w-5 h-5" />
      case 'error': return <XCircle className="w-5 h-5" />
      case 'info': return <Info className="w-5 h-5" />
      default: return <CheckCircle2 className="w-5 h-5" />
    }
  }

  const getColor = (type) => {
    switch (type) {
      case 'success': return 'bg-emerald text-white'
      case 'error': return 'bg-red-500 text-white'
      case 'info': return 'bg-forest text-white'
      default: return 'bg-emerald text-white'
    }
  }

  return (
    <div className="fixed top-20 right-4 z-50 space-y-2">
      {toasts.map(toast => (
        <div
          key={toast.id}
          className={`${getColor(toast.type)} px-6 py-3 rounded-2xl shadow-soft-lg flex items-center gap-3 animate-fadeIn`}
        >
          {getIcon(toast.type)}
          <span className="font-medium">{toast.message}</span>
          <button 
            onClick={() => removeToast(toast.id)} 
            className="ml-2 hover:opacity-70 transition-opacity"
            aria-label="Close"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      ))}
    </div>
  )
}

export default Toast
