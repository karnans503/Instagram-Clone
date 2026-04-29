import React, { useState } from 'react'

const allUsers = [
  { id: 1, username: 'john_doe', name: 'John Doe', avatar: 'https://i.pravatar.cc/150?img=12', followers: '1.2K' },
  { id: 2, username: 'sarah_lee', name: 'Sarah Lee', avatar: 'https://i.pravatar.cc/150?img=25', followers: '3.4K' },
  { id: 3, username: 'react_master', name: 'React Master', avatar: 'https://i.pravatar.cc/150?img=3', followers: '12K' },
  { id: 4, username: 'ui_king', name: 'UI King', avatar: 'https://i.pravatar.cc/150?img=4', followers: '890' },
  { id: 5, username: 'design_master', name: 'Design Master', avatar: 'https://i.pravatar.cc/150?img=21', followers: '5.6K' },
  { id: 6, username: 'frontend_pro', name: 'Frontend Pro', avatar: 'https://i.pravatar.cc/150?img=5', followers: '2.1K' },
  { id: 7, username: 'nature_clicks', name: 'Nature Clicks', avatar: 'https://i.pravatar.cc/150?img=24', followers: '7.8K' },
  { id: 8, username: 'tech_world', name: 'Tech World', avatar: 'https://i.pravatar.cc/150?img=22', followers: '15K' },
]

function SearchModal({ onClose }) {
  const [query, setQuery] = useState('')
  const [followed, setFollowed] = useState({})

  const results = query.trim()
    ? allUsers.filter(u =>
        u.username.toLowerCase().includes(query.toLowerCase()) ||
        u.name.toLowerCase().includes(query.toLowerCase())
      )
    : allUsers

  const toggleFollow = (id) => {
    setFollowed(prev => ({ ...prev, [id]: !prev[id] }))
  }

  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)',
        zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}
    >
      <div
        onClick={e => e.stopPropagation()}
        style={{
          background: 'white', borderRadius: '16px', width: '420px',
          maxHeight: '600px', display: 'flex', flexDirection: 'column',
          overflow: 'hidden', boxShadow: '0 20px 60px rgba(0,0,0,0.2)',
        }}
      >
        {/* Header */}
        <div style={{ padding: '16px 20px', borderBottom: '1px solid #dbdbdb' }}>
          <div style={{
            display: 'flex', alignItems: 'center', gap: '10px',
            background: '#f5f5f5', borderRadius: '10px', padding: '10px 14px',
          }}>
            <i className="bi bi-search" style={{ color: '#888', fontSize: '16px' }}></i>
            <input
              autoFocus
              type="text"
              placeholder="Search"
              value={query}
              onChange={e => setQuery(e.target.value)}
              style={{
                border: 'none', background: 'transparent', outline: 'none',
                fontSize: '15px', flex: 1,
              }}
            />
            {query && (
              <i
                className="bi bi-x-circle-fill"
                onClick={() => setQuery('')}
                style={{ color: '#888', cursor: 'pointer', fontSize: '16px' }}
              ></i>
            )}
          </div>
        </div>

        {/* Results */}
        <div style={{ overflowY: 'auto', flex: 1 }}>
          {!query && (
            <p style={{ padding: '12px 20px', fontWeight: 600, fontSize: '15px', margin: 0 }}>
              Recent
            </p>
          )}
          {results.length === 0 ? (
            <div style={{ padding: '40px', textAlign: 'center', color: '#888' }}>
              No results for "{query}"
            </div>
          ) : (
            results.map(user => (
              <div
                key={user.id}
                style={{
                  display: 'flex', alignItems: 'center', gap: '12px',
                  padding: '10px 20px', cursor: 'pointer',
                  transition: 'background 0.15s',
                }}
                onMouseEnter={e => e.currentTarget.style.background = '#f9f9f9'}
                onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
              >
                <img
                  src={user.avatar}
                  alt={user.username}
                  style={{ width: '46px', height: '46px', borderRadius: '50%', objectFit: 'cover' }}
                />
                <div style={{ flex: 1 }}>
                  <p style={{ margin: 0, fontWeight: 600, fontSize: '14px' }}>{user.username}</p>
                  <p style={{ margin: 0, fontSize: '13px', color: '#888' }}>{user.name} · {user.followers} followers</p>
                </div>
                <button
                  onClick={e => { e.stopPropagation(); toggleFollow(user.id) }}
                  style={{
                    padding: '6px 14px', borderRadius: '8px', fontWeight: 600,
                    fontSize: '13px', cursor: 'pointer', border: '1px solid #dbdbdb',
                    background: followed[user.id] ? 'white' : '#0095f6',
                    color: followed[user.id] ? 'black' : 'white',
                  }}
                >
                  {followed[user.id] ? 'Following' : 'Follow'}
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}

export default SearchModal