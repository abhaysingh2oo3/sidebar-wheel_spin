import { useState } from 'react'
import {
  Settings,
  Database,
  Search,
  Code,
  Zap,
  BarChart3,
  HelpCircle,
  TrendingUp,
  BookOpen,
  Lightbulb
} from 'lucide-react'
import WheelMenu from './assets/WheelMenu'
import './Sidebar.css'

function Sidebar() {
  const [isWheelOpen, setIsWheelOpen] = useState(false)
  const [currentWheelSegments, setCurrentWheelSegments] = useState([])

  // Define menu items with optional wheel segments
  const menuItems = [
    { id: 1, label: 'Admin Panel', icon: Settings },
    { id: 2, label: 'Schema Management', icon: Database },
    { id: 3, label: 'Online Experts', icon: Search },
    { id: 4, label: 'SQL Tools', icon: Code },
    { id: 5, label: 'API', icon: Zap },
    { 
      id: 6, 
      label: 'Data Analysis', 
      icon: BarChart3,
      wheelSegments: [
        { id: 'business-ref', label: 'Business Reference', color: '#7c3aed' },
        { id: 'attribute', label: 'Attribute', color: '#a855f7' },
        { id: 'relation', label: 'Attribute Relation', color: '#ec4899' },
        { id: 'reports', label: 'Reports', color: '#f43f5e' },
        { id: 'insights', label: 'Insights', color: '#fb7185' }
      ]
    },
    { id: 7, label: 'Notifications', icon: HelpCircle }
  ]

  const handleMenuClick = (item) => {
    if (item.wheelSegments) {
      setCurrentWheelSegments(item.wheelSegments)
      setIsWheelOpen(true)
    }
  }

  return (
    <>
      <aside className="sidebar">
        <div className="sidebar-header">
          <div className="logo">
            <span className="logo-text">CL</span>
          </div>
        </div>

        <nav className="sidebar-nav">
          {menuItems.map((item) => {
            const Icon = item.icon
            const hasWheel = item.wheelSegments && item.wheelSegments.length > 0
            
            return (
              <button
                key={item.id}
                onClick={() => handleMenuClick(item)}
                className={`nav-item ${isWheelOpen && hasWheel ? 'active' : ''} ${hasWheel ? 'has-wheel' : ''}`}
                title={item.label}
              >
                <Icon size={24} className="nav-icon" />
                <span className="nav-label">{item.label}</span>
              </button>
            )
          })}
        </nav>
      </aside>

      {/* Wheel Menu - Reusable Component */}
      <WheelMenu 
        isOpen={isWheelOpen} 
        onClose={() => setIsWheelOpen(false)}
        segments={currentWheelSegments}
      />
    </>
  )
}

export default Sidebar
