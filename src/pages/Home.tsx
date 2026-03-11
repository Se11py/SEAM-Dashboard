import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Gavel, User, Calendar } from 'lucide-react'
import OfficialUnLinks from '../components/OfficialUnLinks'
import Breadcrumbs from '../components/Breadcrumbs'
import HeroBackground from '../components/HeroBackground'

export default function Home() {
  return (
    <div>
      <motion.section
        className="relative w-full min-h-[100vh] flex flex-col justify-center overflow-hidden"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <HeroBackground />
        <motion.div
          className="relative z-0 max-w-[1000px] mx-auto px-3 sm:px-6 py-8 sm:py-12 md:py-16 text-center"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut', delay: 0.05 }}
        >
          <Breadcrumbs items={[{ label: 'Dashboard' }]} className="justify-center mb-4" />
          <motion.h1
            className="font-semibold text-2xl sm:text-3xl md:text-4xl text-[var(--text)] mb-2 sm:mb-3 tracking-tight"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05, duration: 0.4 }}
          >
            SEAMUN Dashboard <span className="text-[var(--brand)]" aria-hidden>◇</span>
          </motion.h1>
          <motion.p
            className="text-[var(--text-muted)] text-sm sm:text-base md:text-lg mb-8 sm:mb-12 max-w-xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.4 }}
          >
            A focused dashboard to run committee sessions and prepare for conferences. Choose your role below.
          </motion.p>
          <motion.div
            className="grid sm:grid-cols-2 gap-4 sm:gap-6"
            initial="hidden"
            animate="visible"
            variants={{
              hidden: { opacity: 0, y: 12 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { staggerChildren: 0.08 },
              },
            }}
          >
            <motion.div
              variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0 } }}
              whileHover={{ y: -4, transition: { duration: 0.18 } }}
            >
              <Link
                to="/chair"
                className="group block p-5 sm:p-6 md:p-8 rounded-[var(--radius-card)] border-2 border-[var(--border)] bg-[var(--bg-card)] shadow-[var(--shadow-card)] hover:border-[var(--brand)] hover:bg-[var(--brand-soft)] hover:shadow-lg hover:shadow-[var(--brand)]/10 transition-all duration-200 text-left"
              >
                <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-[var(--brand-soft)] flex items-center justify-center mb-4 group-hover:scale-105 transition-transform duration-200">
                  <Gavel className="w-5 sm:w-6 h-5 sm:h-6 text-[var(--brand)]" />
                </div>
                <h2 className="font-semibold text-lg sm:text-xl text-[var(--text)] mb-2">Chair Room</h2>
                <p className="text-[var(--text-muted)] text-xs sm:text-sm leading-relaxed">
                  Digital Room · Delegates · Motions · Voting · Speakers · Crisis · Archive
                </p>
              </Link>
            </motion.div>
            <motion.div
              variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0 } }}
              whileHover={{ y: -4, transition: { duration: 0.18 } }}
            >
              <Link
                to="/delegate"
                className="group block p-5 sm:p-6 md:p-8 rounded-[var(--radius-card)] border-2 border-[var(--border)] bg-[var(--bg-card)] shadow-[var(--shadow-card)] hover:border-[var(--accent)] hover:bg-[var(--accent-soft)] hover:shadow-lg hover:shadow-[var(--accent)]/10 transition-all duration-200 text-left"
              >
                <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-[var(--accent-soft)] flex items-center justify-center mb-4 group-hover:scale-105 transition-transform duration-200">
                  <User className="w-5 sm:w-6 h-5 sm:h-6 text-[var(--accent)]" />
                </div>
                <h2 className="font-semibold text-lg sm:text-xl text-[var(--text)] mb-2">Delegate Dashboard</h2>
                <p className="text-[var(--text-muted)] text-xs sm:text-sm leading-relaxed">
                  Country · Matrix · Prep · Checklist · Countdown
                </p>
              </Link>
            </motion.div>
          </motion.div>
          <motion.p
            className="mt-8 sm:mt-12 text-[var(--text-muted)] text-xs sm:text-sm flex items-center justify-center gap-2"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.18, duration: 0.35 }}
          >
            <Calendar className="w-3.5 h-3.5 sm:w-4 sm:h-4 flex-shrink-0" />
            <span>Per-conference setup for chairs and delegates</span>
          </motion.p>
          <motion.p
            className="mt-2 text-[var(--text-muted)] text-xs sm:text-sm"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.23, duration: 0.35 }}
          >
            <Link to="/about" className="text-[var(--brand)] font-medium hover:underline underline-offset-2">
              View all features →
            </Link>
          </motion.p>
        </motion.div>
      </motion.section>

      <section className="max-w-[1000px] mx-auto px-3 sm:px-6 py-12 sm:py-16 pt-8 sm:pt-12 text-left">
        <OfficialUnLinks showHeading={true} />
      </section>
    </div>
  )
}
