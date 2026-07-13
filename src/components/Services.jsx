import { motion } from 'framer-motion'
import { HiOutlineCube, HiOutlineCog, HiOutlineLifebuoy } from 'react-icons/hi2'

const services = [
  { icon: <HiOutlineCube />, title: 'Data unification', text: 'Merge product, billing, and marketing data into one clean model — no engineering required.' },
  { icon: <HiOutlineCog />, title: 'Custom workflows', text: 'Automate reports, forecasts, and stakeholder updates with drag-and-drop workflows.' },
  { icon: <HiOutlineLifebuoy />, title: 'Dedicated onboarding', text: 'A solutions engineer maps your metrics and ships your first dashboard in week one.' },
]

export default function Services() {
  return (
    <section className="section" id="services">
      <motion.p className="eyebrow eyebrow--center" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
        What we do
      </motion.p>
      <motion.h2 className="section__title" initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
        Services that keep you in orbit
      </motion.h2>

      <div className="grid grid--3">
        {services.map((s, i) => (
          <motion.div
            key={s.title}
            className="service-card"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.12 }}
            whileHover={{ scale: 1.03 }}
          >
            <div className="service-card__icon">{s.icon}</div>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
