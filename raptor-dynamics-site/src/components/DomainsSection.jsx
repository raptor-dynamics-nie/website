import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import ScrollReveal, { StaggerContainer, StaggerItem } from './ScrollReveal'

// Real technical domains from the PDF
const domains = [
  {
    id: '01',
    title: 'Aerodynamics',
    subtitle: 'Flight Science',
    desc: 'Mastering lift, drag, thrust, and stability. Members study and simulate airflow dynamics to optimize UAV frames for efficient, stable flight across diverse conditions.',
    icon: '◈',
    accent: true,
    details: {
      focus: ['Computational Fluid Dynamics (CFD)', 'Airfoil & Propeller Design', 'Structural Analysis'],
      tools: ['ANSYS Fluent', 'SolidWorks', 'OpenVSP'],
      mission: 'Designing high-endurance and custom-payload airframes.'
    }
  },
  {
    id: '02',
    title: 'Flight Control Systems',
    subtitle: 'Avionics & Control',
    desc: 'Designing and tuning autonomous flight controllers — from PID tuning to GPS-based waypoint navigation and real-time telemetry feedback loops.',
    icon: '◎',
    accent: true,
    details: {
      focus: ['PID Tuning & Simulation', 'Sensor Calibration (IMU, GPS)', 'Waypoint Navigation'],
      tools: ['Mission Planner', 'QGroundControl', 'MATLAB/Simulink'],
      mission: 'Ensuring stable, reliable, and precise autonomous flight control.'
    }
  },
  {
    id: '03',
    title: 'Embedded Systems',
    subtitle: 'Hardware & Firmware',
    desc: 'Programming microcontrollers and SBCs for onboard processing. From sensor fusion to motor ESC programming — the nervous system of every drone we build.',
    icon: '⊞',
    accent: true,
    details: {
      focus: ['Firmware Development', 'Sensor Fusion', 'Custom PCB Design', 'ESC Protocoling'],
      tools: ['C/C++', 'KiCad', 'ArduPilot/PX4', 'ROS'],
      mission: 'Building the reliable hardware backbone for complex aerial robotics.'
    }
  },
  {
    id: '04',
    title: 'AI & Computer Vision',
    subtitle: 'Intelligent Systems',
    desc: 'Integrating machine learning for autonomous object detection, terrain mapping, and intelligent decision-making — pushing drones beyond remote control into true autonomy.',
    icon: '◆',
    accent: true,
    details: {
      focus: ['Object Detection', 'SLAM', 'Path Planning & Obstacle Avoidance'],
      tools: ['Python', 'OpenCV', 'PyTorch/TensorFlow', 'ROS2'],
      mission: 'Transforming drones from manual tools to intelligent agents.'
    }
  },
]

// Real-world applications from the PDF
const applications = [
  {
    code: 'APP-01',
    title: 'Precision Agriculture',
    desc: 'Crop health monitoring and field mapping via multispectral imaging. Aerial spraying systems for targeted pesticide delivery.',
    tag: 'UPCOMING',
  },
  {
    code: 'APP-02',
    title: 'Surveillance & Security',
    desc: 'Real-time aerial surveillance for perimeter monitoring, crowd analysis, and rapid response coordination with ground teams.',
    tag: 'UPCOMING',
  },
  {
    code: 'APP-03',
    title: 'Topographic Mapping',
    desc: 'High-resolution 3D terrain reconstruction using photogrammetry and LiDAR. Replacing weeks of manual survey with hours of autonomous flight.',
    tag: 'UPCOMING',
  },
  {
    code: 'APP-04',
    title: 'Disaster Management',
    desc: 'Search and rescue support using thermal imaging, delivery of emergency supplies to inaccessible zones, and post-disaster damage assessment.',
    tag: 'UPCOMING',
  },
]


function DomainCard({ domain, index, onExplore, isSelected }) {
  return (
    <motion.div
      layout
      className="relative group overflow-hidden clip-corner flex flex-col h-full min-h-[390px]"
      style={{
        background: domain.accent
          ? 'rgba(232,255,0,0.06)'
          : 'rgba(255,255,255,0.04)',
        border: `1px solid ${
          isSelected
            ? 'rgba(232,255,0,0.65)'
            : domain.accent
              ? 'rgba(232,255,0,0.2)'
              : 'rgba(255,255,255,0.1)'
        }`,
        backdropFilter: 'blur(20px) saturate(160%)',
        WebkitBackdropFilter: 'blur(20px) saturate(160%)',
        boxShadow: isSelected
          ? '0 0 22px rgba(232,255,0,0.08)'
          : 'inset 0 1px 0 rgba(255,255,255,0.12), 0 4px 24px rgba(0,0,0,0.2)',
      }}
      whileHover={{ y: -5 }}
      transition={{ type: 'spring', stiffness: 300, damping: 22 }}
    >
      {/* Top bar */}
      <div
        className="flex items-center justify-between px-5 py-3 border-b"
        style={{ borderColor: 'rgba(255,255,255,0.06)' }}
      >
        <span
          className="text-[10px] tracking-[0.25em] uppercase font-semibold"
          style={{ color: 'rgba(245,245,245,0.35)' }}
        >
          {domain.id}
        </span>

        <span
          className="text-lg"
          style={{ color: 'var(--color-accent)', opacity: 0.7 }}
        >
          {domain.icon}
        </span>
      </div>

      {/* Card content */}
      <div className="p-5 flex flex-col flex-1">
        <div
          className="text-[10px] tracking-[0.2em] uppercase mb-2"
          style={{ color: 'rgba(245,245,245,0.35)' }}
        >
          {domain.subtitle}
        </div>

        <h3
          className="font-display text-2xl md:text-3xl tracking-wide mb-3"
          style={{ color: 'var(--color-text)' }}
        >
          {domain.title}
        </h3>

        <p
          className="text-sm leading-relaxed"
          style={{ color: 'rgba(245,245,245,0.5)' }}
        >
          {domain.desc}
        </p>

        {/* Explore button */}
        <div className="mt-auto pt-8 flex items-center justify-between">
          <motion.button
            type="button"
            onClick={() => onExplore(domain)}
            aria-expanded={isSelected}
            className="flex items-center gap-2 text-xs font-semibold tracking-widest uppercase cursor-pointer"
            style={{ color: 'var(--color-accent)' }}
            whileHover={{ gap: 10 }}
            whileTap={{ scale: 0.97 }}
            transition={{ duration: 0.2 }}
          >
            {isSelected ? 'Viewing Details' : 'Explore Domain'}

            <motion.span
              animate={{ x: isSelected ? 0 : [0, 4, 0] }}
              transition={{
                duration: 1.5,
                repeat: isSelected ? 0 : Infinity,
                ease: 'easeInOut',
              }}
            >
              →
            </motion.span>
          </motion.button>

          <div
            className="w-5 h-5 flex-shrink-0"
            style={{
              borderRight: '1px solid rgba(232,255,0,0.3)',
              borderBottom: '1px solid rgba(232,255,0,0.3)',
            }}
          />
        </div>
      </div>

      {/* Hover glow */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 60% 40% at 50% 0%, rgba(232,255,0,0.08) 0%, transparent 70%)',
        }}
        initial={{ opacity: 0 }}
        whileHover={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
      />
    </motion.div>
  )
}


function DomainDetails({ domain, onClose }) {
  return (
    <AnimatePresence mode="wait">
      {domain && (
        <motion.div
          key={domain.id}
          initial={{ opacity: 0, y: 20, height: 0 }}
          animate={{ opacity: 1, y: 0, height: 'auto' }}
          exit={{ opacity: 0, y: -10, height: 0 }}
          transition={{ duration: 0.35, ease: 'easeInOut' }}
          className="overflow-hidden"
        >
          <div
            className="relative mt-6 p-6 md:p-8 clip-corner"
            style={{
              background: 'rgba(232,255,0,0.035)',
              border: '1px solid rgba(232,255,0,0.25)',
              boxShadow: '0 10px 40px rgba(0,0,0,0.2)',
            }}
          >
            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-5 mb-8">
              <div>
                <div
                  className="text-xs tracking-[0.25em] uppercase mb-3"
                  style={{ color: 'var(--color-accent)' }}
                >
                  DOMAIN {domain.id} / {domain.subtitle}
                </div>

                <h3
                  className="font-display text-3xl md:text-4xl tracking-wide"
                  style={{ color: 'var(--color-text)' }}
                >
                  {domain.title}
                </h3>

                <p
                  className="text-sm leading-relaxed mt-3 max-w-2xl"
                  style={{ color: 'rgba(245,245,245,0.55)' }}
                >
                  {domain.desc}
                </p>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="self-start px-4 py-2 text-xs font-bold tracking-widest uppercase cursor-pointer transition-colors"
                style={{
                  color: 'var(--color-accent)',
                  border: '1px solid rgba(232,255,0,0.25)',
                }}
              >
                Close ×
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <div
                  className="text-[10px] tracking-[0.2em] uppercase font-bold mb-3"
                  style={{ color: 'rgba(245,245,245,0.35)' }}
                >
                  Key Focus Areas
                </div>

                <ul className="space-y-2">
                  {domain.details.focus.map((item) => (
                    <li
                      key={item}
                      className="text-sm leading-relaxed flex gap-2"
                      style={{ color: 'rgba(245,245,245,0.7)' }}
                    >
                      <span style={{ color: 'var(--color-accent)' }}>›</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <div
                  className="text-[10px] tracking-[0.2em] uppercase font-bold mb-3"
                  style={{ color: 'rgba(245,245,245,0.35)' }}
                >
                  Tools & Software
                </div>

                <div className="flex flex-wrap gap-2">
                  {domain.details.tools.map((tool) => (
                    <span
                      key={tool}
                      className="px-3 py-1.5 text-xs rounded-sm"
                      style={{
                        background: 'rgba(255,255,255,0.07)',
                        color: 'rgba(245,245,245,0.75)',
                        border: '1px solid rgba(255,255,255,0.08)',
                      }}
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <div
                  className="text-[10px] tracking-[0.2em] uppercase font-bold mb-3"
                  style={{ color: 'rgba(245,245,245,0.35)' }}
                >
                  Domain Objective
                </div>

                <p
                  className="text-sm leading-relaxed italic font-medium"
                  style={{ color: 'var(--color-accent)' }}
                >
                  "{domain.details.mission}"
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

function AppCard({ app, index }) {
  return (
    <motion.div
      className="relative p-5 clip-corner group flex flex-col h-full"
      style={{
        background: 'rgba(255,255,255,0.04)',
        border: '1px solid rgba(255,255,255,0.1)',
        backdropFilter: 'blur(20px) saturate(160%)',
        WebkitBackdropFilter: 'blur(20px) saturate(160%)',
        boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.12), 0 4px 24px rgba(0,0,0,0.2)',
      }}
      whileHover={{ borderColor: 'rgba(232,255,0,0.3)', y: -4 }}
      transition={{ type: 'spring', stiffness: 300, damping: 22 }}
    >
      <div className="flex items-center justify-between mb-3">
        <span className="font-mono text-[10px] tracking-widest" style={{ color: 'rgba(245,245,245,0.25)' }}>
          {app.code}
        </span>
        <span
          className="text-[9px] tracking-widest uppercase font-bold px-2 py-0.5 clip-corner"
          style={{ background: 'rgba(232,255,0,0.1)', color: 'rgba(232,255,0,0.8)' }}
        >
          {app.tag}
        </span>
      </div>
      <h3 className="font-display text-xl tracking-wide mb-2" style={{ color: 'var(--color-text)' }}>
        {app.title}
      </h3>
      <p className="text-sm leading-relaxed" style={{ color: 'rgba(245,245,245,0.45)' }}>
        {app.desc}
      </p>

      {/* Animated accent dot */}
      <div
        className="absolute bottom-4 right-4 w-1 h-1 rounded-full"
        style={{ background: 'rgba(232,255,0,0.3)', animation: 'pulse-dot 2s ease-in-out infinite' }}
      />
    </motion.div>
  )
}

export default function DomainsSection() {
  const [selectedDomain, setSelectedDomain] = useState(null)
  return (
    <>
      {/* ═══════════════ DOMAINS ═══════════════ */}
      <section id="domains" className="relative py-32 px-6 md:px-12 lg:px-20" style={{ background: 'var(--color-bg)' }}>
        {/* Section label */}
        <ScrollReveal variant="slideLeft" delay={0}>
          <div className="flex items-center gap-4 mb-4">
            <div className="w-8 h-px" style={{ background: 'var(--color-accent)' }} />
            <span className="text-xs tracking-[0.25em] uppercase font-semibold" style={{ color: 'var(--color-accent)' }}>
              Technical Domains
            </span>
          </div>
        </ScrollReveal>

        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
          <ScrollReveal variant="fadeUp" delay={0.1}>
            <motion.h2 
              className="font-display text-[clamp(2.5rem,6vw,5.5rem)] leading-[0.92] tracking-tight inline-block cursor-crosshair origin-left" 
              style={{ color: 'var(--color-text)' }}
              whileHover={{ y: -6, scale: 1.05 }}
              transition={{ type: 'spring', stiffness: 400, damping: 15 }}
            >
              WHAT WE<br />
              <span style={{ WebkitTextStroke: '1px rgba(245,245,245,0.2)', WebkitTextFillColor: 'transparent' }}>
                MASTER
              </span>
            </motion.h2>
          </ScrollReveal>

          <ScrollReveal variant="fadeUp" delay={0.2} className="max-w-xs">
            <p className="text-sm leading-relaxed" style={{ color: 'rgba(245,245,245,0.45)' }}>
              Four interconnected disciplines that power every drone we design and every
              mission we execute. Hands-on, real-world, no shortcuts.
            </p>
          </ScrollReveal>
        </div>

        <StaggerContainer
  className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-stretch"
  stagger={0.1}
  delayChildren={0.2}
>
  {domains.map((domain, i) => (
    <StaggerItem
      key={domain.id}
      variant="fadeUp"
      className="h-full"
    >
      <DomainCard
        domain={domain}
        index={i}
        isSelected={selectedDomain?.id === domain.id}
        onExplore={(selected) => {
          setSelectedDomain((current) =>
            current?.id === selected.id ? null : selected
          )
        }}
      />
    </StaggerItem>
  ))}
</StaggerContainer>

<DomainDetails
  domain={selectedDomain}
  onClose={() => setSelectedDomain(null)}
/>
      </section>

      {/* ═══════════════ APPLICATIONS ═══════════════ */}
      <section id="applications" className="relative py-32 px-6 md:px-12 lg:px-20" style={{ background: 'var(--color-surface)' }}>
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse 60% 50% at 80% 50%, rgba(232,255,0,0.04) 0%, transparent 70%)' }}
        />

        <ScrollReveal variant="slideLeft" delay={0}>
          <div className="flex items-center gap-4 mb-4">
            <div className="w-8 h-px" style={{ background: 'var(--color-accent)' }} />
            <span className="text-xs tracking-[0.25em] uppercase font-semibold" style={{ color: 'var(--color-accent)' }}>
              Real-World Applications
            </span>
          </div>
        </ScrollReveal>

        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
          <ScrollReveal variant="fadeUp" delay={0.1}>
            <motion.h2 
              className="font-display text-[clamp(2.5rem,6vw,5.5rem)] leading-[0.92] tracking-tight inline-block cursor-crosshair origin-left" 
              style={{ color: 'var(--color-text)' }}
              whileHover={{ y: -6, scale: 1.05 }}
              transition={{ type: 'spring', stiffness: 400, damping: 15 }}
            >
              DRONES FOR<br />
              <span style={{ WebkitTextStroke: '1px rgba(245,245,245,0.2)', WebkitTextFillColor: 'transparent' }}>
                REAL IMPACT
              </span>
            </motion.h2>
          </ScrollReveal>

          <ScrollReveal variant="fadeUp" delay={0.2} className="max-w-xs">
            <p className="text-sm leading-relaxed" style={{ color: 'rgba(245,245,245,0.45)' }}>
              Our UAV systems aren't lab experiments. They solve real problems — in fields, in crises,
              on maps, and in the sky above communities that need them most.
            </p>
          </ScrollReveal>
        </div>

        <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4" stagger={0.1} delayChildren={0.2}>
          {applications.map((app, i) => (
            <StaggerItem key={app.code} variant="fadeUp" className="h-full">
              <AppCard app={app} index={i} />
            </StaggerItem>
          ))}
        </StaggerContainer>
      </section>
    </>
  )
}
