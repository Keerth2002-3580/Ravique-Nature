import { useState, useEffect } from 'react'
import { Clock } from 'lucide-react'

const Countdown = ({ targetDate }) => {
  const [timeLeft, setTimeLeft] = useState({
    hours: 0,
    minutes: 0,
    seconds: 0
  })

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date().getTime()
      const target = new Date(targetDate).getTime()
      const difference = target - now

      if (difference > 0) {
        setTimeLeft({
          hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((difference % (1000 * 60)) / 1000)
        })
      }
    }, 1000)

    return () => clearInterval(interval)
  }, [targetDate])

  const TimeBox = ({ value, label }) => (
    <div className="relative group">
      <div className="bg-background-card dark:bg-background-dark-card rounded-2xl p-4 min-w-[70px] shadow-soft border border-sage/20 dark:border-sage/10 group-hover:shadow-soft-md group-hover:border-emerald/30 transition-all duration-300">
        {/* Subtle glow effect */}
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-emerald/0 to-emerald/0 group-hover:from-emerald/5 group-hover:to-forest/5 transition-all duration-300"></div>
        
        <div className="relative z-10">
          <div className="text-3xl font-bold bg-gradient-to-r from-forest to-emerald bg-clip-text text-transparent">
            {String(value).padStart(2, '0')}
          </div>
          <div className="text-xs font-semibold text-text-muted dark:text-text-dark-muted mt-1 uppercase tracking-wider">
            {label}
          </div>
        </div>
      </div>
    </div>
  )

  return (
    <div className="flex items-center justify-center gap-3">
      <div className="hidden sm:flex items-center gap-2 mr-2">
        <Clock className="w-5 h-5 text-emerald" strokeWidth={2.5} />
        <span className="text-sm font-semibold text-forest dark:text-text-dark-primary">Ends in:</span>
      </div>
      
      <div className="flex items-center gap-2">
        <TimeBox value={timeLeft.hours} label="Hours" />
        <span className="text-2xl font-bold text-emerald animate-pulse">:</span>
        <TimeBox value={timeLeft.minutes} label="Mins" />
        <span className="text-2xl font-bold text-emerald animate-pulse">:</span>
        <TimeBox value={timeLeft.seconds} label="Secs" />
      </div>
    </div>
  )
}

export default Countdown
