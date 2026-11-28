import { useEffect } from 'react'
import { Check, X } from 'lucide-react'

export default function Toast({ message, type = 'success', onClose }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose()
    }, 3000)

    return () => clearTimeout(timer)
  }, [onClose])

  return (
    <div className="fixed bottom-4 right-4 z-50 animate-slide-up">
      <div className={`flex items-center space-x-3 px-6 py-4 rounded-lg shadow-lg ${
        type === 'success' ? 'bg-sage text-white' : 'bg-rose text-white'
      }`}>
        {type === 'success' ? <Check size={20} /> : <X size={20} />}
        <span className="font-medium">{message}</span>
      </div>
    </div>
  )
}
