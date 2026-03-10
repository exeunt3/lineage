import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const CHAPTERS = [
  {
    cluster: 'cybernetics',
    title: 'Cybernetics and the Distributed Mind',
    text: 'From Wiener\'s founding insight that feedback and control are shared by machines and organisms, cybernetics built a framework for understanding intelligence as relational, distributed, and adaptive. Bateson extended this into an "ecology of mind" — where pattern and relation matter more than substance. Varela and Maturana then revealed that cognition is not representation but enaction: organisms and environments co-produce reality through active sense-making.',
  },
  {
    cluster: 'process',
    title: 'Process and Becoming',
    text: 'Whitehead\'s process philosophy displaced static substance with dynamic event. Simondon radicalized this: individuation precedes the individual — beings are not fixed things but ongoing processes of formation. Deleuze and Guattari assembled this into a philosophy of difference, multiplicity, and becoming that resists every form of closure. Open Machine inherits this commitment to openness as ontological principle.',
  },
  {
    cluster: 'media',
    title: 'Mediation and Apparatus',
    text: 'McLuhan saw that media are not mere tools but environments that restructure sense ratios and social organization. Foucault and Flusser revealed the apparatus — the heterogeneous infrastructure that produces subjects, conducts, and images. Stiegler showed that technics is not external to the human but constitutive of it: memory, attention, and desire are always already technical. Open Machine maps these systems to understand how experience is shaped.',
  },
  {
    cluster: 'posthuman',
    title: 'More-Than-Human Worlds',
    text: 'Haraway\'s cyborg manifesto announced a world where human/machine/animal distinctions had collapsed into productive hybridity. Latour showed that agency is distributed across human and nonhuman actors alike. Tsing and Stengers attend to the plural, messy ecologies where life survives in disturbed conditions. Open Machine takes seriously that design must think with — not merely about — nonhuman actors.',
  },
  {
    cluster: 'governance',
    title: 'Protocols, Commons, and Governance',
    text: 'Ostrom demonstrated that communities can govern shared resources through polycentric, adaptive institutions without either state or market. This opened space for thinking about distributed coordination — open protocols, peer production, metagovernance — as alternatives to centralized control. Open Machine draws on this tradition to imagine governance systems that are as open and adaptive as the worlds they coordinate.',
  },
  {
    cluster: 'core',
    title: 'Open Machine as Convergence',
    text: 'Open Machine is the node where these intellectual currents converge and recombine. It holds cybernetics alongside process philosophy, media theory alongside posthumanism, governance alongside art. The project does not synthesize these traditions into a unified theory but keeps them in productive tension — using each to trouble the others, and all of them to trouble the world.',
  },
]

const CLUSTER_COLORS = {
  cybernetics: '#3b82f6',
  process: '#f59e0b',
  media: '#a855f7',
  posthuman: '#22c55e',
  governance: '#f97316',
  art: '#ec4899',
  core: '#e2e8f0',
  downstream: '#94a3b8',
}

export default function StoryMode({ chapter, clusterColors, onChapterChange, onClose, onPanToCluster }) {
  const current = CHAPTERS[chapter]
  const color = CLUSTER_COLORS[current.cluster] || '#94a3b8'
  const isFirst = chapter === 0
  const isLast = chapter === CHAPTERS.length - 1

  const handleNext = () => {
    const next = chapter + 1
    if (next < CHAPTERS.length) {
      onChapterChange(next)
      onPanToCluster(CHAPTERS[next].cluster)
    }
  }

  const handlePrev = () => {
    const prev = chapter - 1
    if (prev >= 0) {
      onChapterChange(prev)
      onPanToCluster(CHAPTERS[prev].cluster)
    }
  }

  return (
    <motion.div
      initial={{ y: 80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      exit={{ y: 80, opacity: 0 }}
      transition={{ type: 'spring', damping: 30, stiffness: 280 }}
      style={{
        position: 'fixed',
        bottom: '24px',
        left: '50%',
        transform: 'translateX(-50%)',
        width: '540px',
        maxWidth: 'calc(100vw - 48px)',
        background: 'rgba(10, 11, 20, 0.96)',
        backdropFilter: 'blur(24px)',
        border: `1px solid ${color}30`,
        borderBottom: `3px solid ${color}60`,
        borderRadius: '12px',
        overflow: 'hidden',
        zIndex: 200,
        boxShadow: `0 20px 60px rgba(0,0,0,0.6), 0 0 40px ${color}10`,
      }}
    >
      {/* Top bar */}
      <div style={{
        height: '3px',
        background: `linear-gradient(90deg, ${color}, ${color}40)`,
      }} />

      {/* Chapter progress */}
      <div style={{
        display: 'flex',
        gap: '4px',
        padding: '12px 16px 0',
      }}>
        {CHAPTERS.map((_, i) => (
          <button
            key={i}
            onClick={() => { onChapterChange(i); onPanToCluster(CHAPTERS[i].cluster) }}
            style={{
              flex: 1,
              height: '3px',
              borderRadius: '9999px',
              background: i === chapter
                ? CLUSTER_COLORS[CHAPTERS[i].cluster]
                : i < chapter
                  ? `${CLUSTER_COLORS[CHAPTERS[i].cluster]}50`
                  : 'rgba(255,255,255,0.08)',
              border: 'none',
              cursor: 'pointer',
              padding: 0,
              transition: 'background 0.3s',
            }}
          />
        ))}
      </div>

      {/* Content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={chapter}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.25 }}
          style={{ padding: '16px 20px 20px' }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px' }}>
            <span style={{
              fontSize: '9px',
              fontFamily: 'monospace',
              color: '#334155',
              textTransform: 'uppercase',
              letterSpacing: '0.12em',
            }}>
              Chapter {chapter + 1} / {CHAPTERS.length}
            </span>
            <span style={{
              width: '6px',
              height: '6px',
              borderRadius: '50%',
              background: color,
              boxShadow: `0 0 6px ${color}`,
            }} />
            <span style={{
              fontSize: '9px',
              fontFamily: 'monospace',
              color: color,
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              opacity: 0.8,
            }}>
              {current.cluster}
            </span>
          </div>

          <h3 style={{
            color: color,
            fontSize: '16px',
            fontWeight: '600',
            fontFamily: 'Georgia, serif',
            marginBottom: '12px',
            lineHeight: '1.3',
          }}>
            {current.title}
          </h3>

          <p style={{
            color: '#94a3b8',
            fontSize: '12px',
            lineHeight: '1.75',
            fontFamily: 'Georgia, serif',
          }}>
            {current.text}
          </p>
        </motion.div>
      </AnimatePresence>

      {/* Controls */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '12px 20px 16px',
        borderTop: '1px solid rgba(255,255,255,0.05)',
      }}>
        <button
          onClick={handlePrev}
          disabled={isFirst}
          style={{
            padding: '7px 16px',
            borderRadius: '6px',
            fontSize: '11px',
            fontFamily: 'monospace',
            border: '1px solid rgba(255,255,255,0.1)',
            background: 'rgba(255,255,255,0.04)',
            color: isFirst ? '#2a3040' : '#64748b',
            cursor: isFirst ? 'not-allowed' : 'pointer',
            transition: 'all 0.15s',
          }}
        >
          ← Previous
        </button>

        <button
          onClick={onClose}
          style={{
            padding: '5px 12px',
            borderRadius: '6px',
            fontSize: '10px',
            fontFamily: 'monospace',
            border: '1px solid rgba(255,255,255,0.06)',
            background: 'transparent',
            color: '#334155',
            cursor: 'pointer',
          }}
        >
          Exit Story
        </button>

        {!isLast ? (
          <button
            onClick={handleNext}
            style={{
              padding: '7px 16px',
              borderRadius: '6px',
              fontSize: '11px',
              fontFamily: 'monospace',
              border: `1px solid ${color}50`,
              background: `${color}15`,
              color: color,
              cursor: 'pointer',
              transition: 'all 0.15s',
            }}
            onMouseEnter={e => { e.currentTarget.style.background = `${color}25` }}
            onMouseLeave={e => { e.currentTarget.style.background = `${color}15` }}
          >
            Next →
          </button>
        ) : (
          <button
            onClick={onClose}
            style={{
              padding: '7px 16px',
              borderRadius: '6px',
              fontSize: '11px',
              fontFamily: 'monospace',
              border: `1px solid ${color}50`,
              background: `${color}15`,
              color: color,
              cursor: 'pointer',
            }}
          >
            Explore →
          </button>
        )}
      </div>
    </motion.div>
  )
}
