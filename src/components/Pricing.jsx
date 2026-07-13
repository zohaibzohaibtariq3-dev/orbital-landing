import { useState } from 'react'
import { motion } from 'framer-motion'
import { HiOutlineCheck } from 'react-icons/hi2'

const plans = [
  { name: 'Starter', monthly: 29, yearly: 24, features: ['Up to 3 team seats', 'Core dashboards', 'Email support', '5 integrations'] },
  { name: 'Growth', monthly: 79, yearly: 65, features: ['Up to 15 team seats', 'Custom dashboards', 'Priority support', 'Unlimited integrations'], featured: true },
  { name: 'Scale', monthly: 199, yearly: 165, features: ['Unlimited seats', 'Dedicated onboarding', 'SSO & audit logs', 'Custom SLAs'] },
]

export default function Pricing() {
  const [yearly, setYearly] = useState(false)

  return (
    <section className="section" id="pricing">
      <motion.p className="eyebrow eyebrow--center" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
        Simple pricing
      </motion.p>
      <motion.h2 className="section__title" initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
        Pick a plan that fits your stage
      </motion.h2>

      <div className="pricing__toggle">
        <span className={!yearly ? 'active' : ''}>Monthly</span>
        <button className="switch" onClick={() => setYearly(!yearly)} aria-label="Toggle billing period">
          <motion.span className="switch__knob" animate={{ x: yearly ? 24 : 2 }} />
        </button>
        <span className={yearly ? 'active' : ''}>Yearly <em>(save 20%)</em></span>
      </div>

      <div className="grid grid--3">
        {plans.map((p, i) => (
          <motion.div
            key={p.name}
            className={`price-card glass ${p.featured ? 'price-card--featured' : ''}`}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            whileHover={{ y: -6 }}
          >
            {p.featured && <span className="price-card__badge">Most popular</span>}
            <h3>{p.name}</h3>
            <div className="price-card__price">
              <span>$</span>{yearly ? p.yearly : p.monthly}<small>/mo</small>
            </div>
            <ul>
              {p.features.map((f) => (
                <li key={f}><HiOutlineCheck /> {f}</li>
              ))}
            </ul>
            <button className={`btn ${p.featured ? 'btn--primary' : 'btn--ghost'} btn--full`}>
              Choose {p.name}
            </button>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
