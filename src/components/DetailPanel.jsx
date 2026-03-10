import React, { useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const TYPE_LABELS = {
  thinker: 'Thinker',
  concept: 'Concept',
  tradition: 'Tradition',
  'project-expression': 'Project',
  downstream: 'Downstream Theme',
}

const ERA_LABELS = {
  'early-20c': 'Early 20th c.',
  'mid-20c': 'Mid 20th c.',
  'late-20c': 'Late 20th c.',
  'contemporary': 'Contemporary',
}

export default function DetailPanel({ node, data, clusterColors, onClose, onNodeSelect }) {
  const clusterColor = node ? (clusterColors[node.cluster] || '#8a7d6e') : '#8a7d6e'

  const { influences, influencedBy } = useMemo(() => {
    if (!node || !data) return { influences: [], influencedBy: [] }

    const influences = []
    const influencedBy = []

    data.edges.forEach(e => {
      const src = typeof e.source === 'object' ? e.source.id : e.source
      const tgt = typeof e.target === 'object' ? e.target.id : e.target

      if (src === node.id) {
        const targetNode = data.nodes.find(n => n.id === tgt)
        if (targetNode) influences.push({ node: targetNode, relation: e.relation, weight: e.weight })
      }
      if (tgt === node.id) {
        const sourceNode = data.nodes.find(n => n.id === src)
        if (sourceNode) influencedBy.push({ node: sourceNode, relation: e.relation, weight: e.weight })
      }
    })

    influences.sort((a, b) => (b.weight || 0) - (a.weight || 0))
    influencedBy.sort((a, b) => (b.weight || 0) - (a.weight || 0))

    return { influences, influencedBy }
  }, [node, data])

  const RelationBadge = ({ relation }) => {
    const styles = {
      direct_influence: { bg: 'rgba(0,0,0,0.05)', color: '#8a7d6e', label: 'direct influence' },
      conceptual_affinity: { bg: 'rgba(0,0,0,0.04)', color: '#8a7d6e', label: 'affinity' },
      applied_extension: { bg: 'rgba(0,0,0,0.05)', color: '#6a5d50', label: 'extension' },
    }
    const s = styles[relation] || styles.direct_influence
    return (
      <span style={{
        fontSize: '9px',
        padding: '1px 6px',
        borderRadius: '9999px',
        background: s.bg,
        color: s.color,
        fontFamily: "'Courier New', monospace",
        marginLeft: '6px',
        letterSpacing: '0.04em',
      }}>
        {s.label}
      </span>
    )
  }

  const NodeLink = ({ nodeData, relation }) => {
    if (!nodeData) return null
    const color = clusterColors[nodeData.cluster] || '#8a7d6e'
    return (
      <button
        onClick={() => onNodeSelect(nodeData)}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          padding: '6px 8px',
          borderRadius: '6px',
          background: 'rgba(0,0,0,0.03)',
          border: '1px solid rgba(0,0,0,0.05)',
          cursor: 'pointer',
          width: '100%',
          textAlign: 'left',
          transition: 'background 0.15s',
        }}
        onMouseEnter={e => e.currentTarget.style.background = 'rgba(0,0,0,0.07)'}
        onMouseLeave={e => e.currentTarget.style.background = 'rgba(0,0,0,0.03)'}
      >
        <span style={{
          width: '8px',
          height: '8px',
          borderRadius: '50%',
          background: color,
          flexShrink: 0,
          boxShadow: `0 0 6px ${color}80`,
        }} />
        <span style={{ color: '#2a2018', fontSize: '12px', flex: 1 }}>{nodeData.label}</span>
        {relation && <RelationBadge relation={relation} />}
      </button>
    )
  }

  return (
    <AnimatePresence>
      {node && (
        <motion.div
          key={node.id}
          initial={{ x: 380, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: 380, opacity: 0 }}
          transition={{ type: 'spring', damping: 28, stiffness: 300 }}
          style={{
            position: 'fixed',
            top: 0,
            right: 0,
            bottom: 0,
            width: '360px',
            background: 'rgba(247, 243, 234, 0.98)',
            backdropFilter: 'blur(12px)',
            borderLeft: '1px solid #c8baa8',
            display: 'flex',
            flexDirection: 'column',
            zIndex: 100,
          }}
        >
          {/* Top accent bar */}
          <div style={{
            height: '4px',
            background: `linear-gradient(90deg, ${clusterColor}, ${clusterColor}40)`,
            flexShrink: 0,
          }} />

          {/* Header */}
          <div style={{
            padding: '20px 20px 16px',
            borderBottom: '1px solid #ddd5c4',
            flexShrink: 0,
          }}>
            {/* Close button — top right */}
            <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '12px' }}>
              <button
                onClick={onClose}
                style={{
                  background: 'rgba(0,0,0,0.05)',
                  border: '1px solid #c8baa8',
                  borderRadius: '2px',
                  color: '#8a7d6e',
                  cursor: 'pointer',
                  padding: '4px 8px',
                  fontSize: '14px',
                  lineHeight: 1,
                  transition: 'background 0.15s',
                }}
                onMouseEnter={e => e.currentTarget.style.background = 'rgba(0,0,0,0.1)'}
                onMouseLeave={e => e.currentTarget.style.background = 'rgba(0,0,0,0.05)'}
              >
                ✕
              </button>
            </div>

            {/* Portrait + name row */}
            <div style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
              {/* Portrait */}
              {node.image && (
                <div style={{ flexShrink: 0 }}>
                  <div style={{
                    width: '72px',
                    height: '72px',
                    borderRadius: '50%',
                    overflow: 'hidden',
                    border: `2px solid ${clusterColor}60`,
                    boxShadow: `0 0 16px ${clusterColor}40, 0 0 40px ${clusterColor}15`,
                  }}>
                    <img
                      src={node.image}
                      alt={node.label}
                      style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top center' }}
                      onError={e => { e.currentTarget.parentElement.style.display = 'none' }}
                    />
                  </div>
                </div>
              )}

              {/* Name + badges */}
              <div style={{ flex: 1, minWidth: 0 }}>
                <h2 style={{
                  color: '#1a1510',
                  fontSize: '21px',
                  fontWeight: '700',
                  marginBottom: '8px',
                  lineHeight: '1.25',
                  fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif",
                }}>
                  {node.label}
                </h2>
                <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', alignItems: 'center' }}>
                  <span style={{
                    fontSize: '10px',
                    padding: '2px 8px',
                    borderRadius: '9999px',
                    background: `${clusterColor}20`,
                    color: clusterColor,
                    border: `1px solid ${clusterColor}40`,
                    fontFamily: "'Courier New', monospace",
                    textTransform: 'uppercase',
                    letterSpacing: '0.08em',
                  }}>
                    {TYPE_LABELS[node.type] || node.type}
                  </span>
                  {node.era && (
                    <span style={{
                      fontSize: '10px',
                      padding: '2px 8px',
                      borderRadius: '9999px',
                      background: 'rgba(0,0,0,0.04)',
                      color: '#8a7d6e',
                      fontFamily: "'Courier New', monospace",
                    }}>
                      {ERA_LABELS[node.era] || node.era}
                    </span>
                  )}
                </div>
                {node.type === 'thinker' && (node.birth_year || node.death_year) && (
                  <p style={{ color: '#6a5d50', fontSize: '12px', marginTop: '6px', fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif" }}>
                    {node.birth_year || '?'}{node.death_year ? ` — ${node.death_year}` : ' — present'}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Scrollable content */}
          <div
            className="detail-panel-scroll"
            style={{
              flex: 1,
              overflowY: 'auto',
              padding: '20px',
              display: 'flex',
              flexDirection: 'column',
              gap: '20px',
            }}
          >
            {/* Cluster */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{
                width: '10px',
                height: '10px',
                borderRadius: '50%',
                background: clusterColor,
                boxShadow: `0 0 8px ${clusterColor}`,
                flexShrink: 0,
              }} />
              <span style={{ color: '#8a7d6e', fontSize: '11px', fontFamily: "'Courier New', monospace", textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                {node.cluster} cluster
              </span>
            </div>

            {/* Summary */}
            {node.summary && (
              <div>
                <p style={{
                  color: '#4a4038',
                  fontSize: '13px',
                  lineHeight: '1.75',
                  fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif",
                }}>
                  {node.summary}
                </p>
              </div>
            )}

            {/* Why it matters */}
            {node.why_it_matters && (
              <div style={{
                background: `linear-gradient(135deg, ${clusterColor}0a, transparent)`,
                border: `1px solid ${clusterColor}20`,
                borderLeft: `3px solid ${clusterColor}60`,
                borderRadius: '0 6px 6px 0',
                padding: '12px 14px',
              }}>
                <p style={{ color: '#8a7d6e', fontSize: '10px', fontFamily: "'Courier New', monospace", textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '6px' }}>
                  Why it matters
                </p>
                <p style={{ color: '#2a2018', fontSize: '12.5px', lineHeight: '1.65', fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif" }}>
                  {node.why_it_matters}
                </p>
              </div>
            )}

            {/* Tags */}
            {node.tags && node.tags.length > 0 && (
              <div>
                <p style={{ color: '#8a7d6e', fontSize: '10px', fontFamily: "'Courier New', monospace", textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '8px' }}>
                  Tags
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px' }}>
                  {node.tags.map(tag => (
                    <span key={tag} className="tag-pill">{tag}</span>
                  ))}
                </div>
              </div>
            )}

            {/* Works */}
            {node.works && node.works.length > 0 && (
              <div>
                <p style={{ color: '#8a7d6e', fontSize: '10px', fontFamily: "'Courier New', monospace", textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '8px' }}>
                  Key Works
                </p>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  {node.works.map(work => (
                    <li key={work} style={{
                      color: '#6a5d50',
                      fontSize: '12px',
                      fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif",
                      fontStyle: 'italic',
                      paddingLeft: '12px',
                      position: 'relative',
                    }}>
                      <span style={{ position: 'absolute', left: 0, color: clusterColor, opacity: 0.6 }}>›</span>
                      {work}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Influenced by */}
            {influencedBy.length > 0 && (
              <div>
                <p style={{ color: '#8a7d6e', fontSize: '10px', fontFamily: "'Courier New', monospace", textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '8px' }}>
                  Influenced by
                </p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  {influencedBy.slice(0, 8).map(({ node: n, relation }) => (
                    <NodeLink key={n.id} nodeData={n} relation={relation} />
                  ))}
                </div>
              </div>
            )}

            {/* Influences */}
            {influences.length > 0 && (
              <div>
                <p style={{ color: '#8a7d6e', fontSize: '10px', fontFamily: "'Courier New', monospace", textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '8px' }}>
                  Influences / Extends
                </p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  {influences.slice(0, 8).map(({ node: n, relation }) => (
                    <NodeLink key={n.id} nodeData={n} relation={relation} />
                  ))}
                </div>
              </div>
            )}

            {/* Spacer */}
            <div style={{ height: '20px' }} />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
