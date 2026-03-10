import React, { useState, useCallback, useRef } from 'react'
import Graph from './components/Graph.jsx'
import DetailPanel from './components/DetailPanel.jsx'
import FilterBar from './components/FilterBar.jsx'
import StoryMode from './components/StoryMode.jsx'
import MiniMap from './components/MiniMap.jsx'
import lineageData from './data/lineage.json'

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

export default function App() {
  const [selectedNode, setSelectedNode] = useState(null)
  const [hoveredNode, setHoveredNode] = useState(null)
  const [activeFilters, setActiveFilters] = useState({
    clusters: new Set(['cybernetics', 'process', 'media', 'posthuman', 'governance', 'art', 'core', 'downstream']),
    relations: new Set(['direct_influence', 'conceptual_affinity', 'applied_extension']),
    eras: new Set(['early-modern', 'early-20c', 'mid-20c', 'late-20c', 'contemporary']),
  })
  const [searchQuery, setSearchQuery] = useState('')
  const [storyMode, setStoryMode] = useState({ active: false, chapter: 0 })
  const [highlightedNodes, setHighlightedNodes] = useState(null)
  const [viewTransform, setViewTransform] = useState({ x: 0, y: 0, k: 0.85 })
  const [nodePositions, setNodePositions] = useState({})
  const [timelineMode, setTimelineMode] = useState(false)
  const graphRef = useRef(null)

  const handleNodeSelect = useCallback((node) => {
    setSelectedNode(prev => prev?.id === node?.id ? null : node)
  }, [])

  const handleNodeHover = useCallback((node) => {
    setHoveredNode(node)
  }, [])

  const handleFilterChange = useCallback((type, value) => {
    setActiveFilters(prev => {
      const newFilters = { ...prev, [type]: new Set(prev[type]) }
      if (newFilters[type].has(value)) {
        newFilters[type].delete(value)
      } else {
        newFilters[type].add(value)
      }
      return newFilters
    })
  }, [])

  const handleSearchChange = useCallback((query) => {
    setSearchQuery(query)
  }, [])

  const handleStoryModeToggle = useCallback(() => {
    setStoryMode(prev => ({ ...prev, active: !prev.active, chapter: 0 }))
  }, [])

  const handleStoryChapterChange = useCallback((chapter) => {
    setStoryMode(prev => ({ ...prev, chapter }))

    const chapterClusters = [
      ['cybernetics'],
      ['process'],
      ['media'],
      ['posthuman'],
      ['governance'],
      ['cybernetics', 'process', 'media', 'posthuman', 'governance', 'art', 'core', 'downstream'],
    ]

    const clustersToHighlight = chapterClusters[chapter] || []

    if (chapter === 5) {
      setHighlightedNodes(null)
    } else {
      const highlighted = new Set(
        lineageData.nodes
          .filter(n => clustersToHighlight.includes(n.cluster))
          .map(n => n.id)
      )
      setHighlightedNodes(highlighted)
    }
  }, [])

  const handleResetView = useCallback(() => {
    if (graphRef.current?.resetView) {
      graphRef.current.resetView()
    }
    setHighlightedNodes(null)
    setSearchQuery('')
  }, [])

  const handlePanToCluster = useCallback((cluster) => {
    if (graphRef.current?.panToCluster) {
      graphRef.current.panToCluster(cluster)
    }
  }, [])

  const handleViewTransformChange = useCallback((t) => {
    setViewTransform(t)
  }, [])

  const handleNodePositionsChange = useCallback((positions) => {
    setNodePositions(positions)
  }, [])

  const handleTimelineModeToggle = useCallback(() => {
    setTimelineMode(m => !m)
  }, [])

  const handleMiniMapClick = useCallback((x, y) => {
    if (graphRef.current?.panTo) {
      graphRef.current.panTo(x, y)
    }
  }, [])

  return (
    <div className="relative w-full h-screen overflow-hidden" style={{ background: '#f4f0e6' }}>
      {/* Main Graph */}
      <Graph
        ref={graphRef}
        data={lineageData}
        selectedNode={selectedNode}
        hoveredNode={hoveredNode}
        activeFilters={activeFilters}
        searchQuery={searchQuery}
        highlightedNodes={highlightedNodes}
        clusterColors={CLUSTER_COLORS}
        timelineMode={timelineMode}
        onNodeSelect={handleNodeSelect}
        onNodeHover={handleNodeHover}
        onViewTransformChange={handleViewTransformChange}
        onNodePositionsChange={handleNodePositionsChange}
      />

      {/* Filter Bar */}
      <FilterBar
        activeFilters={activeFilters}
        searchQuery={searchQuery}
        clusterColors={CLUSTER_COLORS}
        onFilterChange={handleFilterChange}
        onSearchChange={handleSearchChange}
        onResetView={handleResetView}
        onStoryModeToggle={handleStoryModeToggle}
        storyModeActive={storyMode.active}
        timelineMode={timelineMode}
        onTimelineModeToggle={handleTimelineModeToggle}
      />

      {/* Detail Panel */}
      <DetailPanel
        node={selectedNode}
        data={lineageData}
        clusterColors={CLUSTER_COLORS}
        onClose={() => setSelectedNode(null)}
        onNodeSelect={handleNodeSelect}
      />

      {/* Story Mode */}
      {storyMode.active && (
        <StoryMode
          chapter={storyMode.chapter}
          clusterColors={CLUSTER_COLORS}
          onChapterChange={handleStoryChapterChange}
          onClose={handleStoryModeToggle}
          onPanToCluster={handlePanToCluster}
        />
      )}

      {/* Mini Map */}
      <MiniMap
        data={lineageData}
        nodePositions={nodePositions}
        viewTransform={viewTransform}
        clusterColors={CLUSTER_COLORS}
        onNavigate={handleMiniMapClick}
      />
    </div>
  )
}
