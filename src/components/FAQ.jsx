import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { HiOutlineChevronDown } from 'react-icons/hi2'

const faqs = [
  { q: 'Do I need a credit card to start the free trial?', a: 'No — the 14-day trial is completely free, no card required. You can add billing details anytime before it ends.' },
  { q: 'Can I switch plans later?', a: 'Yes, upgrades apply instantly and downgrades take effect at the start of your next billing cycle.' },
  { q: 'Which data sources does Orbital support?', a: 'Stripe, HubSpot, Segment, Salesforce, and most SQL warehouses, plus a REST API for anything custom.' },
  { q: 'Is my data secure?', a: 'Orbital is SOC 2 Type II certified, encrypts data at rest and in transit, and supports SSO for enterprise teams.' },
]

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState(0)

  return (
    <section className="section section--narrow" id="faq">
      <motion.p className="eyebrow eyebrow--center" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
        Questions
      </motion.p>
      <motion.h2 className="section__title" initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
        Frequently asked questions
      </motion.h2>

      <div className="faq">
        {faqs.map((f, i) => (
          <div key={f.q} className="faq__item glass">
            <button className="faq__question" onClick={() => setOpenIdx(openIdx === i ? -1 : i)}>
              {f.q}
              <motion.span animate={{ rotate: openIdx === i ? 180 : 0 }}>
                <HiOutlineChevronDown />
              </motion.span>
            </button>
            <AnimatePresence initial={false}>
              {openIdx === i && (
                <motion.div
                  className="faq__answer"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <p>{f.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </section>
  )
}
