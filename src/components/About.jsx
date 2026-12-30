import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Award,
  Briefcase,
  CreditCard,
  Eye,
  GraduationCap,
  Headset,
  ListChecks,
  MessageSquare,
  Users,
  Wrench,
} from 'lucide-react'
import Container from './Container.jsx'

const experienceSkills = [
  { label: 'Customer service', Icon: Headset },
  { label: 'Clear communication', Icon: MessageSquare },
  { label: 'Troubleshooting', Icon: Wrench },
  { label: 'Multitasking', Icon: ListChecks },
  { label: 'Teamwork', Icon: Users },
  { label: 'FinTech credit & subscriptions', Icon: CreditCard },
]

const journey = [
  {
    id: 'bsit',
    period: 'Present',
    title: 'BS Information Technology',
    place: 'Cebu Roosevelt Memorial Colleges, Bogo City, Cebu',
    detail: 'Full-time student building modern web software and client-ready interfaces.',
    award: null,
    Icon: GraduationCap,
  },
  {
    id: 'ctnp',
    period: 'Oct 2025 – Mar 2026',
    title: 'Customer Service Representative',
    place: 'Cebu Tele-Net (CTNP), Cebu City',
    detail:
      'FinTech account: credit and subscription management, account reviews, churn reduction, cancellations, and credit adjustments.',
    award: null,
    Icon: Briefcase,
  },
  {
    id: 'bstm',
    period: 'Aug 2025 – Dec 2025',
    title: 'Bachelor of Science in Tourism Management',
    place: 'Cebu Technological University, Main Campus, Cebu City',
    detail: 'First semester only.',
    award: null,
    Icon: GraduationCap,
  },
  {
    id: 'qualfon',
    period: 'May 2023 – Mar 2025',
    title: 'Customer Service Representative',
    place: 'Qualfon Philippines, Cebu City',
    detail: 'Handled high-volume customer inquiries and resolved complex issues under pressure.',
    award: 'Top Agent Certification, awarded 7 August 2024',
    Icon: Briefcase,
  },
  {
    id: 'jollibee',
    period: 'Aug 2019 – Jan 2022',
    title: 'Service Crew',
    place: 'Jollibee Corp. / Topserve Solutions, Mandaue City',
    detail: 'Took orders and assisted customers as part of a fast-paced team.',
    award: null,
    Icon: Briefcase,
  },
  {
    id: 'shs',
    period: '2018 – 2020',
    title: 'Senior High School graduate',
    place: 'Asian College of Technology, Cebu City',
    detail: null,
    award: null,
    Icon: GraduationCap,
  },
]

const reveal = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } },
}

function ProfilePhoto() {
  const [failed, setFailed] = useState(false)

  if (failed) {
    return (
      <div
        className="about__photo about__photo--fallback"
        role="img"
        aria-label="Placeholder for Mark Marvin Noynay's profile photo"
      >
        MN
      </div>
    )
  }

  return (
    <img
      className="about__photo"
      src="/profile.jpg"
      alt="Mark Marvin Noynay smiling slightly, wearing a black suit, white shirt, and black tie with a star-shaped brooch"
      width="400"
      height="400"
      loading="lazy"
      onError={() => setFailed(true)}
    />
  )
}

function About({ onOpenCertificate }) {
  return (
    <section id="about" className="section" aria-labelledby="about-heading">
      <Container>
        <div className="about-grid">
          <motion.div
            variants={reveal}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
          >
            <p className="eyebrow">Background</p>
            <h2 id="about-heading" className="section__title">About Me</h2>

            <div className="about__card glass-card">
              <div className="about__photo-frame">
                <ProfilePhoto />
              </div>

              <div className="about__prose">
                <p>
                  I'm a BS Information Technology student at Cebu Roosevelt Memorial Colleges, based
                  in Cebu City. Before studying IT full time, I spent years in customer service at
                  Qualfon Philippines and Cebu Tele-Net managing FinTech accounts and solving real
                  problems daily.
                </p>
                <p>
                  For clients, that background is an advantage: I communicate clearly, listen
                  closely, troubleshoot calmly, and deliver without disappearing mid-project. Today
                  I channel that discipline into building sharp, practical websites and web apps for
                  businesses, students, and local communities.
                </p>
              </div>

              <h3 className="subheading">Client-ready strengths</h3>
              <ul className="chip-list" aria-label="Skills from work experience">
                {experienceSkills.map(({ label, Icon }) => (
                  <li key={label} className="chip chip--gold">
                    <Icon size={13} aria-hidden="true" />
                    {label}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          <motion.div
            variants={reveal}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.15 }}
          >
            <p className="eyebrow">Timeline</p>
            <h2 className="section__title">Journey So Far</h2>
            <ol className="journey-list">
              {journey.map(({ id, period, title, place, detail, award, Icon }) => (
                <li key={id} className="journey-item">
                  <span className="journey-item__marker" aria-hidden="true">
                    <Icon size={13} />
                  </span>
                  <div className="journey-item__content">
                    <p className="journey-item__period">{period}</p>
                    <h3 className="journey-item__title">{title}</h3>
                    <p className="journey-item__place">{place}</p>
                    {detail && <p className="journey-item__detail">{detail}</p>}
                    {award && (
                      <button
                        type="button"
                        className="journey-item__award journey-item__award--button"
                        onClick={onOpenCertificate}
                        title="View Top Agent certificate"
                      >
                        <Award size={14} aria-hidden="true" />
                        <span>{award}</span>
                        <Eye size={13} aria-hidden="true" />
                      </button>
                    )}
                  </div>
                </li>
              ))}
            </ol>
          </motion.div>
        </div>
      </Container>
    </section>
  )
}

export default About
