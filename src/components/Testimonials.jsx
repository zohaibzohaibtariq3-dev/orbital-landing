import { motion } from 'framer-motion'
import { HiMiniStar } from 'react-icons/hi2'

const items = [
  { name: 'Amara Chen', role: 'CEO, Fablewave', text: "Orbital replaced four spreadsheets and a Looker instance. Our board deck now takes ten minutes to build." },
  { name: 'Diego Ferreira', role: 'Head of Growth, Nordway', text: 'The alerting alone paid for itself — we caught a churn spike three weeks before it would have hit revenue.' },
  { name: 'Priya Nair', role: 'COO, Lattice Health', text: 'Setup took one afternoon. Every stakeholder now looks at the same numbers, finally.' },
]

export default function Testimonials() {
  return (
    <section className="section" id="testimonials">
      <motion.p className="eyebrow eyebrow--center" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
        Loved by founders
      </motion.p>
      <motion.h2 className="section__title" initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
        Don't just take our word for it
      </motion.h2>

      <div className="grid grid--3">
        {items.map((t, i) => (
          <motion.div
            key={t.name}
            className="card glass testimonial"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
          >
            <div className="testimonial__stars">
              {Array.from({ length: 5 }).map((_, s) => <HiMiniStar key={s} />)}
            </div>
            <p>"{t.text}"</p>
            <div className="testimonial__author">
              <span className="avatar">{t.name.charAt(0)}</span>
              <div>
                <strong>{t.name}</strong>
                <small>{t.role}</small>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
