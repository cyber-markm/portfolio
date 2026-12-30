import { useState } from 'react'
import { Bot, Code2, Pause, Play } from 'lucide-react'
import Section from './Section.jsx'
import html5 from 'devicon/icons/html5/html5-original.svg'
import css3 from 'devicon/icons/css3/css3-original.svg'
import javascript from 'devicon/icons/javascript/javascript-original.svg'
import react from 'devicon/icons/react/react-original.svg'
import vite from 'devicon/icons/vitejs/vitejs-original.svg'
import framerMotion from 'devicon/icons/motion/motion-original.svg'
import vscode from 'devicon/icons/vscode/vscode-original.svg'

const skills = [
  { id: 'html', name: 'HTML5', short: 'HTML5', note: 'Clean structure, accessibility, and semantics', icon: html5 },
  { id: 'css', name: 'CSS3', short: 'CSS3', note: 'Responsive layouts, glassmorphism, and theming', icon: css3 },
  { id: 'js', name: 'JavaScript', short: 'JavaScript', note: 'Interactive logic and dynamic UI state', icon: javascript },
  { id: 'react', name: 'React', short: 'React', note: 'Reusable components and fast interfaces', icon: react },
  { id: 'vite', name: 'Vite', short: 'Vite', note: 'Modern tooling and optimized builds', icon: vite },
  { id: 'motion', name: 'Framer Motion', short: 'Framer', note: 'Smooth scroll reveals and micro-interactions', icon: framerMotion },
  { id: 'vscode', name: 'VS Code', short: 'VS Code', note: 'Where I architect, debug, and ship', icon: vscode },
  { id: 'ai', name: 'AI-assisted development', short: 'AI Tools', note: 'Directing AI workflows, then testing every detail', Icon: Bot },
]

function Skills() {
  const [activeId, setActiveId] = useState(null)
  const [paused, setPaused] = useState(false)

  const activeSkill = skills.find((skill) => skill.id === activeId) ?? null

  return (
    <Section
      id="skills"
      eyebrow="Tech Stack"
      title="Tools & Technologies"
      subtitle="The modern web stack I use to craft fast, reliable, and visually striking client experiences. Hover any tool to spotlight it."
      alt
    >
      <div className="skills-layout">
        <div className="orbit-wrap">
          <div className={paused ? 'orbit orbit--paused' : 'orbit'} aria-hidden="true">
            <div className="orbit__outer-ring" />
            <div className="orbit__ring">
              {skills.map(({ id, short, icon, Icon }, i) => {
                const isActive = activeId === id
                return (
                  <div
                    key={id}
                    className={isActive ? 'orbit__item is-active' : 'orbit__item'}
                    style={{ '--i': i, '--n': skills.length }}
                    onMouseEnter={() => setActiveId(id)}
                    onMouseLeave={() => setActiveId(null)}
                  >
                    <div className="orbit__badge">
                      <span className="orbit__tile">
                        {icon ? (
                          <img src={icon} alt="" width="24" height="24" />
                        ) : (
                          <Icon size={21} aria-hidden="true" />
                        )}
                      </span>
                      <span className="orbit__name">{short}</span>
                    </div>
                  </div>
                )
              })}
            </div>
            <div className="orbit__hub">
              <Code2 size={24} aria-hidden="true" />
            </div>
          </div>

          <div className="orbit-controls">
            <button
              type="button"
              className="orbit__toggle"
              onClick={() => setPaused((value) => !value)}
              aria-pressed={paused}
            >
              {paused ? <Play size={14} aria-hidden="true" /> : <Pause size={14} aria-hidden="true" />}
              {paused ? 'Resume orbit' : 'Pause orbit'}
            </button>
          </div>
        </div>

        <div className="skills-panel">
          <div className="skill-callout" aria-live="polite">
            <p className="skill-callout__eyebrow">
              {activeSkill ? activeSkill.name : 'Spotlight'}
            </p>
            <p className="skill-callout__text">
              {activeSkill
                ? activeSkill.note
                : 'Hover or focus a technology below to inspect how it powers my builds.'}
            </p>
          </div>

          <ul className="skill-list">
            {skills.map(({ id, name, note, icon, Icon }) => {
              const isActive = activeId === id
              return (
                <li
                  key={id}
                  className={isActive ? 'skill-list__row is-active' : 'skill-list__row'}
                  onMouseEnter={() => setActiveId(id)}
                  onMouseLeave={() => setActiveId(null)}
                  onFocus={() => setActiveId(id)}
                  onBlur={() => setActiveId(null)}
                  tabIndex={0}
                >
                  <span className="skill-list__badge" aria-hidden="true">
                    {icon ? (
                      <img src={icon} alt="" width="18" height="18" />
                    ) : (
                      <Icon size={16} />
                    )}
                  </span>
                  <span className="skill-list__name">{name}</span>
                  <span className="skill-list__note">{note}</span>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </Section>
  )
}

export default Skills
