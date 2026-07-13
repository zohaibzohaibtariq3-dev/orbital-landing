import { useState } from 'react'
import { motion } from 'framer-motion'
import { HiOutlinePaperAirplane, HiOutlineCheckCircle } from 'react-icons/hi2'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = (e) => {
    e.preventDefault()
    setSent(true)
  }

  return (
    <section className="section section--narrow" id="contact">
      <motion.p className="eyebrow eyebrow--center" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
        Get in touch
      </motion.p>
      <motion.h2 className="section__title" initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
        Let's bring your data into orbit
      </motion.h2>

      <motion.form
        className="contact-form glass"
        onSubmit={handleSubmit}
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        {sent ? (
          <div className="contact-form__success">
            <HiOutlineCheckCircle size={40} />
            <h3>Message sent</h3>
            <p>Thanks {form.name || 'there'} — our team will reply within one business day.</p>
          </div>
        ) : (
          <>
            <div className="contact-form__row">
              <div className="field">
                <label>Name</label>
                <input name="name" value={form.name} onChange={handleChange} placeholder="Your name" required />
              </div>
              <div className="field">
                <label>Email</label>
                <input type="email" name="email" value={form.email} onChange={handleChange} placeholder="you@company.com" required />
              </div>
            </div>
            <div className="field">
              <label>Message</label>
              <textarea name="message" rows="4" value={form.message} onChange={handleChange} placeholder="Tell us about your team" required />
            </div>
            <button type="submit" className="btn btn--primary btn--full">
              Send message <HiOutlinePaperAirplane />
            </button>
          </>
        )}
      </motion.form>
    </section>
  )
}
