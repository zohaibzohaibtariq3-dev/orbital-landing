import { motion } from 'framer-motion'
import { HiOutlineChartBar, HiOutlineBolt, HiOutlineShieldCheck, HiOutlinePuzzlePiece } from 'react-icons/hi2'

const features = [
  { icon: <HiOutlineChartBar />, title: 'Live dashboards', text: 'Revenue, funnel, and cohort views update the instant new data lands.' },
  { icon: <HiOutlineBolt />, title: 'Instant alerts', text: 'Get pinged the second a metric drifts outside its expected orbit.' },
  { icon: <HiOutlineShieldCheck />, title: 'Bank-grade security', text: 'SOC 2 Type II, SSO, and role-based access baked in from day one.' },
  { icon: <HiOutlinePuzzlePiece />, title: '40+ integrations', text: 'Stripe, HubSpot, Segment, and your warehouse — connected in minutes.' },
]

export default function Features() {
  return (
    <section className="section" id="features">
      <motion.p className="eyebrow eyebrow--center" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
        Why teams switch to Orbital
      </motion.p>
      <motion.h2 className="section__title" initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
        Built for teams that move fast
      </motion.h2>

      <div className="grid grid--4">
        {features.map((f, i) => (
          <motion.div
            key={f.title}
            className="card glass"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            whileHover={{ y: -8 }}
          >
            <div className="card__icon">{f.icon}</div>
            <h3>{f.title}</h3>
            <p>{f.text}</p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
