import { motion } from 'framer-motion'
import { HiOutlineArrowRight, HiOutlinePlay } from 'react-icons/hi'

export default function Hero() {
  return (
    <section className="hero" id="hero">
      <div className="hero__orbits" aria-hidden="true">
        <div className="orbit-ring orbit-ring--1" />
        <div className="orbit-ring orbit-ring--2" />
        <div className="orbit-ring orbit-ring--3" />
        <motion.div
          className="orbit-node"
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 18, ease: 'linear' }}
        >
          <span className="orbit-node__dot" />
        </motion.div>
      </div>

      <motion.p
        className="eyebrow"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        Growth analytics, built for orbit-speed startups
      </motion.p>

      <motion.h1
        className="hero__title"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.1 }}
      >
        Every metric that matters,<br />in one gravity well.
      </motion.h1>

      <motion.p
        className="hero__subtitle"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.2 }}
      >
        Orbital pulls revenue, product, and marketing data into a single live dashboard —
        so your team stops guessing and starts steering.
      </motion.p>

      <motion.div
        className="hero__actions"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.3 }}
      >
        <button className="btn btn--primary">
          Start free trial <HiOutlineArrowRight />
        </button>
        <button className="btn btn--ghost">
          <HiOutlinePlay /> Watch demo
        </button>
      </motion.div>

      <motion.div
        className="hero__panel glass"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4 }}
      >
        <div className="hero__panel-row">
          <div>
            <span className="hero__panel-label">MRR</span>
            <span className="hero__panel-value">$84,210</span>
          </div>
          <div>
            <span className="hero__panel-label">Active users</span>
            <span className="hero__panel-value">12,904</span>
          </div>
          <div>
            <span className="hero__panel-label">Churn</span>
            <span className="hero__panel-value hero__panel-value--good">1.8%</span>
          </div>
        </div>
        <div className="hero__panel-bars">
          {[40, 65, 50, 80, 60, 95, 70].map((h, i) => (
            <motion.span
              key={i}
              className="hero__bar"
              initial={{ height: 0 }}
              animate={{ height: `${h}%` }}
              transition={{ duration: 0.8, delay: 0.6 + i * 0.08 }}
            />
          ))}
        </div>
      </motion.div>
    </section>
  )
}
