import { motion } from 'framer-motion'
import { HiOutlineCheckCircle } from 'react-icons/hi2'

const points = [
  'Founded by ex-Stripe and ex-Segment data engineers',
  'Trusted by 1,200+ startups across 40 countries',
  'Average setup time: under 15 minutes',
]

export default function About() {
  return (
    <section className="section section--split" id="about">
      <motion.div
        className="about__visual glass"
        initial={{ opacity: 0, x: -40 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <div className="about__ring" />
        <div className="about__core">
          <span>2019</span>
          <small>Founded</small>
        </div>
      </motion.div>

      <motion.div
        className="about__content"
        initial={{ opacity: 0, x: 40 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <p className="eyebrow">About Orbital</p>
        <h2 className="section__title section__title--left">
          We built the analytics tool we always wished we had
        </h2>
        <p className="about__text">
          After years of stitching together spreadsheets and half-broken dashboards,
          our founders built Orbital to be the single source of truth every startup deserves —
          fast to set up, honest with its numbers, and beautiful enough to actually enjoy using.
        </p>
        <ul className="about__list">
          {points.map((p) => (
            <li key={p}><HiOutlineCheckCircle /> {p}</li>
          ))}
        </ul>
      </motion.div>
    </section>
  )
}
