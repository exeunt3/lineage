import React, { useState, useRef, useCallback, useMemo } from 'react'

const MAP_W = 200
const MAP_H = 140

const CLUSTER_COLORS = {
  cybernetics: '#1e50a2',
  process: '#9a5010',
  media: '#5c2d91',
  posthuman: '#1a6b4a',
  governance: '#b84c10',
  art: '#a8205a',
  core: '#0f172a',
  downstream: '#5a6070',
}

export default function MiniMap({ data, nodePositions, viewTransform, clusterColors, onNavigate }) {
  const [collapsed, setCollapsed] = useState(false)
  const svgRef = useRef(null)

  // Compute bounds of all node positions
  const bounds = useMemo(() => {
    const positions = Object.values(nodePositions)
    if (positions.length === 0) return { minX: -500, maxX: 500, minY: -500, maxY: 500 }
    const xs = positions.map(p => p.x)
    const ys = positions.map(p => p.y)
    const pad = 60
    return {
      minX: Math.min(...xs) - pad,
      maxX: Math.max(...xs) + pad,
      minY: Math.min(...ys) - pad,
      maxY: Math.max(...ys) + pad,
    }
  }, [nodePositions])

  const worldW = bounds.maxX - bounds.minX
  const worldH = bounds.maxY - bounds.minY

  // Scale world to map
  const scaleX = MAP_W / worldW
  const scaleY = MAP_H / worldH
  const scale = Math.min(scaleX, scaleY) * 0.9

  const toMapX = (wx) => (wx - bounds.minX) * scale + (MAP_W - worldW * scale) / 2
  const toMapY = (wy) => (wy - bounds.minY) * scale + (MAP_H - worldH * scale) / 2

  // Viewport rect in world space
  const viewportRect = useMemo(() => {
    // What part of world is visible?
    // viewport center is at (-viewTransform.x / viewTransform.k, -viewTransform.y / viewTransform.k)
    // but we need the SVG element size
    const svgW = window.innerWidth
    const svgH = window.innerHeight
    const wx = -viewTransform.x / viewTransform.k
    const wy = -viewTransform.y / viewTransform.k
    const ww = svgW / viewTransform.k
    const wh = svgH / viewTransform.k

    return {
      x: toMapX(wx),
      y: toMapY(wy),
      w: ww * scale,
      h: wh * scale,
    }
  }, [viewTransform, bounds, scale])

  const handleMapClick = useCallback((e) => {
    if (!svgRef.current) return
    const rect = svgRef.current.getBoundingClientRect()
    const mx = e.clientX - rect.left
    const my = e.clientY - rect.top
    // Convert map coords to world coords
    const wx = (mx - (MAP_W - worldW * scale) / 2) / scale + bounds.minX
    const wy = (my - (MAP_H - worldH * scale) / 2) / scale + bounds.minY
    onNavigate(wx, wy)
  }, [bounds, scale, worldW, worldH, onNavigate])

  return (
    <div style={{
      position: 'fixed',
      bottom: '24px',
      right: '24px',
      zIndex: 50,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'flex-end',
      gap: '6px',
    }}>
      {/* Toggle button */}
      <button
        onClick={() => setCollapsed(c => !c)}
        style={{
          background: 'rgba(244,240,230,0.92)',
          border: '1px solid #c8baa8',
          borderRadius: '2px',
          color: '#8a7d6e',
          cursor: 'pointer',
          padding: '4px 10px',
          fontSize: '9px',
          fontFamily: 'monospace',
          letterSpacing: '0.08em',
          textTransform: 'uppercase',
          backdropFilter: 'blur(8px)',
        }}
      >
        {collapsed ? '▲ Map' : '▼ Map'}
      </button>

      {/* Mini map */}
      {!collapsed && (
        <div style={{
          background: 'rgba(244, 240, 230, 0.96)',
          backdropFilter: 'blur(16px)',
          border: '1px solid #ddd5c4',
          borderRadius: '3px',
          overflow: 'hidden',
          boxShadow: '2px 2px 12px rgba(0,0,0,0.12)',
        }}>
          <div style={{
            padding: '6px 8px 4px',
            borderBottom: '1px solid #ddd5c4',
            fontSize: '8px',
            fontFamily: 'monospace',
            color: '#8a7d6e',
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
          }}>
            Overview
          </div>
          <svg
            ref={svgRef}
            width={MAP_W}
            height={MAP_H}
            onClick={handleMapClick}
            style={{ display: 'block', cursor: 'crosshair' }}
          >
            {/* Background */}
            <rect width={MAP_W} height={MAP_H} fill="rgba(244,240,230,0.85)" />

            {/* Nodes */}
            {data.nodes.map(node => {
              const pos = nodePositions[node.id]
              if (!pos) return null
              const mx = toMapX(pos.x)
              const my = toMapY(pos.y)
              const color = CLUSTER_COLORS[node.cluster] || '#94a3b8'
              const r = node.id === 'open_machine' ? 4 : Math.max(1.5, (node.size - 10) * 0.25)

              return (
                <circle
                  key={node.id}
                  cx={mx}
                  cy={my}
                  r={r}
                  fill={color}
                  opacity={node.id === 'open_machine' ? 1 : 0.65}
                />
              )
            })}

            {/* Viewport indicator */}
            <rect
              x={viewportRect.x}
              y={viewportRect.y}
              width={viewportRect.w}
              height={viewportRect.h}
              fill="rgba(0,0,0,0.04)"
              stroke="rgba(0,0,0,0.35)"
              strokeWidth="1"
              strokeDasharray="3,2"
            />
          </svg>

          {/* Cluster legend */}
          <div style={{
            padding: '5px 8px 6px',
            borderTop: '1px solid #ddd5c4',
            display: 'flex',
            flexWrap: 'wrap',
            gap: '4px',
          }}>
            {Object.entries(CLUSTER_COLORS).slice(0, 6).map(([cluster, color]) => (
              <div key={cluster} style={{ display: 'flex', alignItems: 'center', gap: '3px' }}>
                <span style={{ width: '5px', height: '5px', borderRadius: '50%', background: color, display: 'block' }} />
                <span style={{ fontSize: '7px', fontFamily: 'monospace', color: '#8a7d6e' }}>{cluster}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
