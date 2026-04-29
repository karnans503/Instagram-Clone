import React, { useState } from 'react'

const exploreData = Array.from({ length: 21 }, (_, i) => ({
  id: i + 1,
  image: `https://picsum.photos/300/300?random=${i + 50}`,
  likes: Math.floor(Math.random() * 5000) + 100,
  comments: Math.floor(Math.random() * 300) + 10,
  isVideo: i % 5 === 4,
}))

const categories = ['For you', 'Reels', 'Photos', 'Videos', 'Travel', 'Food', 'Architecture', 'Art']

function Explore() {
  const [activeCategory, setActiveCategory] = useState('For you')
  const [hovered, setHovered] = useState(null)

  return (
    <div style={{ padding: '20px 30px' }}>
      {/* Search bar */}
      <div style={{
        display: 'flex', alignItems: 'center', gap: '10px',
        background: '#efefef', borderRadius: '10px', padding: '10px 14px',
        marginBottom: '20px', maxWidth: '420px',
      }}>
        <i className="bi bi-search" style={{ color: '#888' }}></i>
        <input
          type="text"
          placeholder="Search"
          style={{ border: 'none', background: 'transparent', outline: 'none', fontSize: '15px', flex: 1 }}
        />
      </div>

      {/* Category chips */}
      <div style={{ display: 'flex', gap: '8px', marginBottom: '20px', overflowX: 'auto', paddingBottom: '4px' }}>
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            style={{
              padding: '6px 16px', borderRadius: '20px', whiteSpace: 'nowrap',
              border: 'none', cursor: 'pointer', fontWeight: 600, fontSize: '13px',
              background: activeCategory === cat ? '#000' : '#efefef',
              color: activeCategory === cat ? 'white' : '#333',
              flexShrink: 0,
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Masonry-style grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '3px' }}>
        {exploreData.map((item, idx) => {
          const isBig = idx % 9 === 0
          return (
            <div
              key={item.id}
              onMouseEnter={() => setHovered(item.id)}
              onMouseLeave={() => setHovered(null)}
              style={{
                position: 'relative',
                gridColumn: isBig ? 'span 2' : 'span 1',
                gridRow: isBig ? 'span 2' : 'span 1',
                aspectRatio: '1',
                cursor: 'pointer',
                overflow: 'hidden',
              }}
            >
              <img
                src={item.image}
                alt=""
                style={{
                  width: '100%', height: '100%', objectFit: 'cover',
                  transform: hovered === item.id ? 'scale(1.05)' : 'scale(1)',
                  transition: 'transform 0.3s',
                }}
              />
              {item.isVideo && (
                <div style={{ position: 'absolute', top: '8px', right: '8px' }}>
                  <i className="bi bi-camera-video-fill" style={{ color: 'white', fontSize: '18px' }}></i>
                </div>
              )}
              {hovered === item.id && (
                <div style={{
                  position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.35)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  gap: '24px', color: 'white', fontWeight: 700, fontSize: '16px',
                }}>
                  <span><i className="bi bi-heart-fill"></i> {item.likes.toLocaleString()}</span>
                  <span><i className="bi bi-chat-fill"></i> {item.comments}</span>
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default Explore