import { useState, useRef, useEffect } from 'react'
import './WheelMenu.css'

const WheelMenu = ({ isOpen, onClose, segments = [] }) => {
  const [rotation, setRotation] = useState(0)
  const [selectedSegment, setSelectedSegment] = useState(0)
  const [isDragging, setIsDragging] = useState(false)
  const [dragStart, setDragStart] = useState(0)
  const wheelRef = useRef(null)

  const segmentCount = segments.length
  const segmentAngle = segmentCount > 0 ? 360 / segmentCount : 0

  // Auto-rotate wheel to center selected segment
  useEffect(() => {
    const targetRotation = -(selectedSegment * segmentAngle)
    setRotation(targetRotation)
  }, [selectedSegment, segmentAngle])

  const handleSegmentClick = (index) => {
    setSelectedSegment(index)
    segments[index]?.onClick?.()
  }

  const handleMouseDown = (e) => {
    setIsDragging(true)
    setDragStart(e.clientX)
  }

  const handleMouseMove = (e) => {
    if (!isDragging) return
    const diff = e.clientX - dragStart
    setRotation(prev => prev + diff * 0.5)
    setDragStart(e.clientX)
  }

  const handleMouseUp = () => {
    setIsDragging(false)
  }

  useEffect(() => {
    if (isDragging) {
      document.addEventListener('mousemove', handleMouseMove)
      document.addEventListener('mouseup', handleMouseUp)
      return () => {
        document.removeEventListener('mousemove', handleMouseMove)
        document.removeEventListener('mouseup', handleMouseUp)
      }
    }
  }, [isDragging, dragStart])

  if (!isOpen || segments.length === 0) return null

  return (
    <>
      {/* Blur Overlay */}
      <div className="wheel-overlay" onClick={onClose}></div>

      <div className="wheel-wrapper">
        <svg
          ref={wheelRef}
          className="wheel-svg"
          style={{
            transform: `rotate(${rotation}deg)`,
            cursor: isDragging ? 'grabbing' : 'grab'
          }}
          viewBox="0 0 400 400"
          preserveAspectRatio="xMidYMid meet"
          onMouseDown={handleMouseDown}
        >
          <defs>
            <radialGradient id="wheelGradient" cx="50%" cy="50%" r="60%">
              <stop offset="0%" stopColor="rgba(168, 85, 247, 0.1)" />
              <stop offset="100%" stopColor="rgba(124, 58, 237, 0.05)" />
            </radialGradient>
            <filter id="glowFilter">
              <feGaussianBlur stdDeviation="3" result="coloredBlur" />
              <feMerge>
                <feMergeNode in="coloredBlur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <filter id="shadowFilter">
              <feDropShadow dx="0" dy="4" stdDeviation="6" floodOpacity="0.2" />
            </filter>
          </defs>

          {/* Background circle */}
          <circle
            cx="200"
            cy="200"
            r="180"
            fill="url(#wheelGradient)"
            stroke="rgba(168, 85, 247, 0.2)"
            strokeWidth="1"
          />

          {/* Segments */}
          {segments && segments.length > 0 && segments.map((segment, index) => {
            if (!segment || !segment.label) return null
            
            const startAngle = (index * segmentAngle - segmentAngle / 2) * (Math.PI / 180)
            const endAngle = ((index + 1) * segmentAngle - segmentAngle / 2) * (Math.PI / 180)
            
            const radius = 150
            const x1 = 200 + radius * Math.cos(startAngle)
            const y1 = 200 + radius * Math.sin(startAngle)
            const x2 = 200 + radius * Math.cos(endAngle)
            const y2 = 200 + radius * Math.sin(endAngle)

            const largeArc = segmentAngle > 180 ? 1 : 0
            const pathData = `M 200 200 L ${x1} ${y1} A ${radius} ${radius} 0 ${largeArc} 1 ${x2} ${y2} Z`

            const isSelected = selectedSegment === index
            const midAngle = (startAngle + endAngle) / 2
            const labelRadius = 95
            const labelX = 200 + labelRadius * Math.cos(midAngle)
            const labelY = 200 + labelRadius * Math.sin(midAngle)

            return (
              <g key={segment.id || index}>
                {/* Segment path */}
                <path
                  d={pathData}
                  fill={isSelected ? segment.color : `${segment.color}40`}
                  stroke="rgba(255, 255, 255, 0.3)"
                  strokeWidth="2"
                  opacity={isSelected ? 1 : 0.7}
                  className="segment-path"
                  onClick={() => handleSegmentClick(index)}
                  filter={isSelected ? 'url(#glowFilter)' : 'url(#shadowFilter)'}
                  style={{
                    cursor: 'pointer',
                    transition: 'all 0.3s ease'
                  }}
                />

                {/* Icon circle */}
                <circle
                  cx={labelX}
                  cy={labelY}
                  r={isSelected ? 40 : 36}
                  fill={segment.color}
                  fillOpacity={isSelected ? 0.95 : 0.8}
                  stroke="white"
                  strokeWidth={isSelected ? 3 : 2}
                  className="segment-circle"
                  onClick={() => handleSegmentClick(index)}
                  style={{
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    filter: isSelected ? 'drop-shadow(0 0 12px ' + segment.color + ')' : 'drop-shadow(0 4px 8px rgba(0,0,0,0.2))'
                  }}
                />

                {/* Label */}
                <text
                  x={labelX}
                  y={labelY}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  fontSize={isSelected ? "10" : "9"}
                  fontWeight="bold"
                  fill="white"
                  className="segment-label"
                  style={{
                    pointerEvents: 'none',
                    transition: 'all 0.3s ease',
                    textShadow: '0 2px 4px rgba(0,0,0,0.5)',
                    letterSpacing: '0.1px',
                    transform: `rotate(${-rotation}deg)`,
                    transformOrigin: `${labelX}px ${labelY}px`
                  }}
                  title={segment.label}
                >
                  {segment.label}
                </text>
              </g>
            )
          })}
        </svg>

        {/* Close button */}
        <button
          onClick={onClose}
          className="wheel-close-btn"
          title="Close wheel"
        >
          ✕
        </button>

        {/* Pointer indicator */}
        <div className="wheel-pointer"></div>
      </div>
    </>
  )
}

export default WheelMenu
