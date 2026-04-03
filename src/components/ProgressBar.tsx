import { motion } from 'framer-motion'

interface ProgressBarProps {
  value: number
  max: number
  label?: string
  helper?: string
  barClassName?: string
}

export const ProgressBar = ({ value, max, label, helper, barClassName = 'from-brand-grass to-brand-sun' }: ProgressBarProps) => {
  const safeMax = Math.max(1, max)
  const percentage = Math.min(100, Math.max(0, (value / safeMax) * 100))

  return (
    <div className="space-y-2">
      {(label || helper) && (
        <div className="flex items-center justify-between gap-3 text-sm font-extrabold text-brand-dark/80">
          <span>{label}</span>
          <span>{helper}</span>
        </div>
      )}
      <div className="h-4 overflow-hidden rounded-full bg-white/60 shadow-inner">
        <motion.div
          className={`h-full rounded-full bg-gradient-to-r ${barClassName}`}
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ type: 'spring', stiffness: 220, damping: 26 }}
        />
      </div>
    </div>
  )
}
