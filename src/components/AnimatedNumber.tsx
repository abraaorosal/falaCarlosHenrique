import { animate } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'

interface AnimatedNumberProps {
  value: number
  className?: string
}

export const AnimatedNumber = ({ value, className }: AnimatedNumberProps) => {
  const [displayValue, setDisplayValue] = useState(value)
  const previousValue = useRef(value)

  useEffect(() => {
    const controls = animate(previousValue.current, value, {
      duration: 0.7,
      onUpdate: (current) => setDisplayValue(Math.round(current)),
    })
    previousValue.current = value

    return () => controls.stop()
  }, [value])

  return <span className={className}>{displayValue}</span>
}
