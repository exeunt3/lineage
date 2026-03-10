import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const CLUSTERS = [
  { id: 'cybernetics', label: 'Cybernetics' },
  { id: 'process', label: 'Process' },
  { id: 'media', label: 'Media' },
  { id: 'posthuman', label: 'Posthuman' },
  { id: 'governance', label: 'Governance' },
  { id: 'art', label: 'Art' },
  { id: 'core', label: 'Core' },
  { id: 'downstream', label: 'Downstream' },
]

const RELATIONS = [
  { id: 'direct_influence', label: 'Direct Influence' },
  { id: 'conceptual_affinity', label: 'Conceptual Affinity' },
  { id: 'applied_extension', label: 'Applied Extension' },
]

const ERAS = [
  { id: 'early-modern', label: 'Early Modern' },
  { id: 'early-20c', label: 'Early 20c' },
  { id: 'mid-20c', label: 'Mid 20c' },
  { id: 'late-20c', label: 'Late 20c' },
  { id: 'contemporary', label: 'Contemporary' },
]

export default function FilterBar({
  activeFilters,
  searchQuery,
  clusterColors,
  onFilterChange,
  onSearchChange,
  onResetView,
  onStoryModeToggle,
  storyModeActive,
  timelineMode,
  onTimelineModeToggle,
}) {
  const [expanded, setExpanded] = useState(false)
  const [searchFocused, setSearchFocused] = useState(false)

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      zIndex: 50,
      background: 'rgba(244, 240, 230, 0.94)',
      backdropFilter: 'blur(12px)',
      borderBottom: '1px solid #c8baa8',
    }}>
      {/* Main row */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        padding: '10px 16px',
        gap: '16px',
      }}>
        {/* Logo / Title */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexShrink: 0 }}>
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
            <circle cx="14" cy="14" r="11" fill="none" stroke="#1a1510" strokeWidth="1" />
            <circle cx="14" cy="14" r="5.5" fill="none" stroke="#1a1510" strokeWidth="0.7" />
            <circle cx="14" cy="14" r="2" fill="#1a1510" />
            <line x1="14" y1="3" x2="14" y2="0" stroke="#1a1510" strokeWidth="0.8"/>
            <line x1="14" y1="25" x2="14" y2="28" stroke="#1a1510" strokeWidth="0.8"/>
            <line x1="3" y1="14" x2="0" y2="14" stroke="#1a1510" strokeWidth="0.8"/>
            <line x1="25" y1="14" x2="28" y2="14" stroke="#1a1510" strokeWidth="0.8"/>
            <circle cx="14" cy="2" r="1.5" fill="#1e50a2" />
            <circle cx="24.5" cy="8" r="1.5" fill="#5c2d91" />
            <circle cx="24.5" cy="20" r="1.5" fill="#1a6b4a" />
            <circle cx="14" cy="26" r="1.5" fill="#b84c10" />
            <circle cx="3.5" cy="20" r="1.5" fill="#9a5010" />
            <circle cx="3.5" cy="8" r="1.5" fill="#a8205a" />
          </svg>
          <div>
            <div style={{ color: '#1a1510', fontSize: '11px', fontWeight: '600', letterSpacing: '0.1em', lineHeight: 1.2, fontFamily: "'Courier New', monospace" }}>
              PHILOSOPHY OF IMMANENCE
            </div>
            <div style={{ color: '#8a7d6e', fontSize: '9px', fontFamily: "'Courier New', monospace", letterSpacing: '0.14em', textTransform: 'uppercase' }}>
              Open Machine Lineage
            </div>
          </div>
        </div>

        {/* Search */}
        <div style={{
          flex: 1,
          maxWidth: '320px',
          position: 'relative',
        }}>
          <svg
            style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', opacity: 0.4 }}
            width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
          >
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.35-4.35" />
          </svg>
          <input
            type="text"
            placeholder="Search nodes, concepts, tags..."
            value={searchQuery}
            onChange={e => onSearchChange(e.target.value)}
            onFocus={() => setSearchFocused(true)}
            onBlur={() => setSearchFocused(false)}
            style={{
              width: '100%',
              background: searchFocused ? 'rgba(255,255,255,0.7)' : 'rgba(255,255,255,0.4)',
              border: `1px solid ${searchFocused ? '#8a7d6e' : '#c8baa8'}`,
              borderRadius: '2px',
              padding: '7px 10px 7px 32px',
              color: '#1a1510',
              fontSize: '12px',
              outline: 'none',
              transition: 'all 0.15s',
            }}
          />
          {searchQuery && (
            <button
              onClick={() => onSearchChange('')}
              style={{
                position: 'absolute',
                right: '8px',
                top: '50%',
                transform: 'translateY(-50%)',
                background: 'none',
                border: 'none',
                color: '#475569',
                cursor: 'pointer',
                padding: '2px',
                fontSize: '12px',
              }}
            >✕</button>
          )}
        </div>

        {/* Cluster filter pills */}
        <div style={{ display: 'flex', gap: '4px', flexWrap: 'nowrap', overflowX: 'auto', flex: 1 }}>
          {CLUSTERS.map(c => {
            const isActive = activeFilters.clusters.has(c.id)
            const color = clusterColors[c.id] || '#94a3b8'
            return (
              <button
                key={c.id}
                onClick={() => onFilterChange('clusters', c.id)}
                style={{
                  padding: '4px 10px',
                  borderRadius: '9999px',
                  fontSize: '10px',
                  fontFamily: 'monospace',
                  letterSpacing: '0.04em',
                  border: `1px solid ${isActive ? color : '#c8baa8'}`,
                  background: isActive ? `${color}18` : 'transparent',
                  color: isActive ? color : '#8a7d6e',
                  cursor: 'pointer',
                  whiteSpace: 'nowrap',
                  transition: 'all 0.15s',
                  flexShrink: 0,
                }}
                onMouseEnter={e => {
                  if (!isActive) {
                    e.currentTarget.style.borderColor = color
                    e.currentTarget.style.color = color
                  }
                }}
                onMouseLeave={e => {
                  if (!isActive) {
                    e.currentTarget.style.borderColor = '#c8baa8'
                    e.currentTarget.style.color = '#8a7d6e'
                  }
                }}
              >
                {c.label}
              </button>
            )
          })}
        </div>

        {/* Right controls */}
        <div style={{ display: 'flex', gap: '6px', flexShrink: 0 }}>
          {/* Timeline toggle */}
          <button
            onClick={onTimelineModeToggle}
            style={{
              padding: '5px 12px',
              borderRadius: '6px',
              fontSize: '11px',
              fontFamily: 'monospace',
              letterSpacing: '0.04em',
              border: `1px solid ${timelineMode ? '#9a5010' : '#c8baa8'}`,
              background: timelineMode ? 'rgba(154,80,16,0.1)' : 'transparent',
              color: timelineMode ? '#9a5010' : '#8a7d6e',
              cursor: 'pointer',
              transition: 'all 0.15s',
            }}
          >
            ⟷ Timeline
          </button>

          {/* Story mode */}
          <button
            onClick={onStoryModeToggle}
            style={{
              padding: '5px 12px',
              borderRadius: '6px',
              fontSize: '11px',
              fontFamily: 'monospace',
              letterSpacing: '0.04em',
              border: `1px solid ${storyModeActive ? '#5c2d91' : '#c8baa8'}`,
              background: storyModeActive ? 'rgba(92,45,145,0.1)' : 'transparent',
              color: storyModeActive ? '#5c2d91' : '#8a7d6e',
              cursor: 'pointer',
              transition: 'all 0.15s',
            }}
          >
            ◎ Story
          </button>

          {/* Expand filters */}
          <button
            onClick={() => setExpanded(e => !e)}
            style={{
              padding: '5px 10px',
              borderRadius: '6px',
              fontSize: '11px',
              border: `1px solid ${expanded ? '#8a7d6e' : '#c8baa8'}`,
              background: expanded ? 'rgba(0,0,0,0.05)' : 'transparent',
              color: expanded ? '#3a3028' : '#8a7d6e',
              cursor: 'pointer',
              transition: 'all 0.15s',
            }}
          >
            {expanded ? '▲' : '▼'} Filters
          </button>

          {/* Reset */}
          <button
            onClick={onResetView}
            style={{
              padding: '5px 10px',
              borderRadius: '6px',
              fontSize: '11px',
              border: '1px solid #c8baa8',
              background: 'transparent',
              color: '#8a7d6e',
              cursor: 'pointer',
              transition: 'all 0.15s',
            }}
            onMouseEnter={e => { e.currentTarget.style.color = '#1a1510'; e.currentTarget.style.borderColor = '#8a7d6e' }}
            onMouseLeave={e => { e.currentTarget.style.color = '#8a7d6e'; e.currentTarget.style.borderColor = '#c8baa8' }}
          >
            ↺ Reset
          </button>
        </div>
      </div>

      {/* Expanded filter row */}
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            style={{ overflow: 'hidden' }}
          >
            <div style={{
              padding: '10px 16px 14px',
              borderTop: '1px solid #ddd5c4',
              display: 'flex',
              gap: '32px',
              alignItems: 'flex-start',
            }}>
              {/* Relations */}
              <div>
                <p style={{ color: '#8a7d6e', fontSize: '9px', fontFamily: "'Courier New', monospace", textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '8px' }}>
                  Relation Types
                </p>
                <div style={{ display: 'flex', gap: '6px' }}>
                  {RELATIONS.map(r => {
                    const isActive = activeFilters.relations.has(r.id)
                    const styles = {
                      direct_influence: '#1e50a2',
                      conceptual_affinity: '#5a6070',
                      applied_extension: '#5c2d91',
                    }
                    const color = styles[r.id] || '#5a6070'
                    return (
                      <button
                        key={r.id}
                        onClick={() => onFilterChange('relations', r.id)}
                        style={{
                          padding: '4px 10px',
                          borderRadius: '2px',
                          fontSize: '10px',
                          fontFamily: "'Courier New', monospace",
                          border: `1px solid ${isActive ? color : '#c8baa8'}`,
                          background: isActive ? `${color}12` : 'transparent',
                          color: isActive ? color : '#8a7d6e',
                          cursor: 'pointer',
                        }}
                      >
                        {r.id === 'direct_influence' && '—'}
                        {r.id === 'conceptual_affinity' && '- -'}
                        {r.id === 'applied_extension' && '→'}
                        {' '}{r.label}
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Eras */}
              <div>
                <p style={{ color: '#8a7d6e', fontSize: '9px', fontFamily: "'Courier New', monospace", textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '8px' }}>
                  Eras
                </p>
                <div style={{ display: 'flex', gap: '6px' }}>
                  {ERAS.map(e => {
                    const isActive = activeFilters.eras.has(e.id)
                    return (
                      <button
                        key={e.id}
                        onClick={() => onFilterChange('eras', e.id)}
                        style={{
                          padding: '4px 10px',
                          borderRadius: '2px',
                          fontSize: '10px',
                          fontFamily: "'Courier New', monospace",
                          border: `1px solid ${isActive ? '#8a7d6e' : '#c8baa8'}`,
                          background: isActive ? 'rgba(0,0,0,0.07)' : 'transparent',
                          color: isActive ? '#3a3028' : '#8a7d6e',
                          cursor: 'pointer',
                        }}
                      >
                        {e.label}
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Legend */}
              <div style={{ marginLeft: 'auto' }}>
                <p style={{ color: '#8a7d6e', fontSize: '9px', fontFamily: "'Courier New', monospace", textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '8px' }}>
                  Edge Legend
                </p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <svg width="30" height="8"><line x1="0" y1="4" x2="30" y2="4" stroke="#1e50a2" strokeWidth="1.2" /></svg>
                    <span style={{ color: '#6a5d50', fontSize: '10px', fontFamily: "'Courier New', monospace" }}>direct influence</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <svg width="30" height="8"><line x1="0" y1="4" x2="30" y2="4" stroke="#5a6070" strokeWidth="0.8" strokeDasharray="8,5" /></svg>
                    <span style={{ color: '#6a5d50', fontSize: '10px', fontFamily: "'Courier New', monospace" }}>conceptual affinity</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <svg width="30" height="8"><line x1="0" y1="4" x2="30" y2="4" stroke="#5c2d91" strokeWidth="1.2" strokeDasharray="3,3" /></svg>
                    <span style={{ color: '#6a5d50', fontSize: '10px', fontFamily: "'Courier New', monospace" }}>applied extension</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
