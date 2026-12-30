import { useRef } from 'react'
import { motion, useInView, useReducedMotion } from 'motion/react'
import { revealVariants } from '../../motion/presets'

function Reveal({ children, className = '' }) {
  const ref = useRef(null)
  const shouldReduceMotion = useReducedMotion()
  const isInView = useInView(ref, { once: true, amount: 0.2 })

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      ref={ref}
      className={className}
      variants={revealVariants}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
    >
      {children}
    </motion.div>
  )
}

export default Reveal
