import React from 'react'
import { useNavigate, useLocation } from 'react-router-dom'

function Sidebar({ onCreateClick, onSearchClick, onLogout, currentUser }) {
  const navigate = useNavigate()
  const location = useLocation()

  const username = currentUser?.username || 'karnan_dev'
  const avatar = currentUser?.avatar || `https://i.pravatar.cc/150?u=${username}`

  const navItems = [
    { icon: 'bi-house-door-fill', label: 'Home', path: '/', action: null },
    { icon: 'bi-search', label: 'Search', path: null, action: 'search' },
    { icon: 'bi-compass', label: 'Explore', path: '/explore', action: null },
    { icon: 'bi-file-play-fill', label: 'Reels', path: '/reels', action: null },
    { icon: 'bi-chat-left-dots-fill', label: 'Messages', path: '/messages', action: null },
    { icon: 'bi-bell-fill', label: 'Notifications', path: '/notifications', action: null },
    { icon: 'bi-plus-square', label: 'Create', path: null, action: 'create' },
  ]

  const handleClick = (item) => {
    if (item.action === 'create') onCreateClick()
    else if (item.action === 'search') onSearchClick()
    else if (item.path) navigate(item.path)
  }

  const isActive = (item) => {
    if (!item.path) return false
    if (item.path === '/') return location.pathname === '/'
    return location.pathname === item.path
  }

  return (
    <div style={{
      width: '240px', height: '100vh', position: 'fixed', left: 0, top: 0,
      background: 'white', borderRight: '1px solid #dbdbdb',
      display: 'flex', flexDirection: 'column', padding: '20px 12px', zIndex: 100,
    }}>
      {/* Logo */}
      <div style={{ fontFamily: 'cursive', fontSize: '26px', fontWeight: 'bold', padding: '16px 12px 24px', letterSpacing: '-0.5px' }}>
        Instagram
      </div>

      {/* Nav Items */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '4px' }}>
        {navItems.map((item) => (
          <div key={item.label} onClick={() => handleClick(item)} style={{
            display: 'flex', alignItems: 'center', gap: '14px', padding: '12px 14px',
            borderRadius: '10px', cursor: 'pointer', fontWeight: isActive(item) ? '700' : '400',
            fontSize: '16px', background: isActive(item) ? '#f5f5f5' : 'transparent', transition: 'background 0.15s',
          }}
            onMouseEnter={e => e.currentTarget.style.background = '#f5f5f5'}
            onMouseLeave={e => e.currentTarget.style.background = isActive(item) ? '#f5f5f5' : 'transparent'}
          >
            <i className={`bi ${item.icon}`} style={{ fontSize: '22px', minWidth: '22px' }}></i>
            <span>{item.label}</span>
          </div>
        ))}

        {/* Profile nav item with real avatar */}
        <div onClick={() => navigate('/profile')} style={{
          display: 'flex', alignItems: 'center', gap: '14px', padding: '12px 14px',
          borderRadius: '10px', cursor: 'pointer', fontWeight: location.pathname === '/profile' ? '700' : '400',
          fontSize: '16px', background: location.pathname === '/profile' ? '#f5f5f5' : 'transparent', transition: 'background 0.15s',
        }}
          onMouseEnter={e => e.currentTarget.style.background = '#f5f5f5'}
          onMouseLeave={e => e.currentTarget.style.background = location.pathname === '/profile' ? '#f5f5f5' : 'transparent'}
        >
          <img src='src\assets\WhatsApp Image 2026-04-15 at 7.29.33 PM.jpeg' alt="" style={{ width: '26px', height: '26px', borderRadius: '50%', objectFit: 'cover', border: location.pathname === '/profile' ? '2px solid #333' : '2px solid transparent' }} />
          <span>Profile</span>
        </div>
      </div>

      {/* Bottom */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px', padding: '12px 14px', borderRadius: '10px', cursor: 'pointer', fontSize: '16px' }}
          onMouseEnter={e => e.currentTarget.style.background = '#f5f5f5'}
          onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
          <i className="bi bi-threads-fill" style={{ fontSize: '22px' }}></i>
          <span>Threads</span>
        </div>

        {/* User info + logout */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 14px', borderTop: '1px solid #f0f0f0', marginTop: '8px' }}>
          <img src='src\assets\WhatsApp Image 2026-04-15 at 7.29.33 PM.jpeg' alt="" style={{ width: '36px', height: '36px', borderRadius: '50%', objectFit: 'cover' }} />
          <div style={{ flex: 1, minWidth: 0 }}>
            <p style={{ margin: 0, fontWeight: 600, fontSize: '13px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{username}</p>
            <p style={{ margin: 0, fontSize: '12px', color: '#888', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{currentUser?.fullName || 'Your Name'}</p>
          </div>
          <button onClick={onLogout} title="Log out" style={{ border: 'none', background: 'none', cursor: 'pointer', color: '#888', fontSize: '16px', padding: '4px' }}>
            <i className="bi bi-box-arrow-right"></i>
          </button>
        </div>
      </div>
    </div>
  )
}

export default Sidebar
















