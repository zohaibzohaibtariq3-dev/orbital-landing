import { motion } from 'framer-motion'

const stats = [
  { value: '1,200+', label: 'Startups onboard' },
  { value: '$2.4B', label: 'Revenue tracked' },
  { value: '99.98%', label: 'Uptime' },
  { value: '4.9/5', label: 'Average rating' },
]

export default function Stats() {
  return (
    <section className="section stats">
      <div className="grid grid--4">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            className="stat"
            initial={{ opacity: 0, scale: 0.85 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
          >
            <span className="stat__value">{s.value}</span>
            <span className="stat__label">{s.label}</span>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
