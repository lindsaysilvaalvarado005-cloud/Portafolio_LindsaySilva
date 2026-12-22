import { motion } from 'framer-motion'

function PageTransition({ className = '', children }) {
  return (
    <motion.div
      className={`page ${className}`.trim()}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.25, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  )
}

export default PageTransition
