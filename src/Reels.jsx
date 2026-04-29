import React, { useState } from 'react'

const reels = [
  {
    id: 1,
    user: { username: 'john_doe', avatar: 'https://i.pravatar.cc/150?img=12' },
    thumbnail: 'https://picsum.photos/400/700?random=61',
    caption: 'Golden hour vibes 🌅 #sunset #nature',
    likes: 12400,
    comments: 342,
    shares: 89,
    audio: 'Original audio · john_doe',
    liked: false,
    saved: false,
  },
  {
    id: 2,
    user: { username: 'sarah_lee', avatar: 'https://i.pravatar.cc/150?img=25' },
    thumbnail: 'https://picsum.photos/400/700?random=62',
    caption: 'Morning coffee routine ☕ #lifestyle',
    likes: 8900,
    comments: 156,
    shares: 44,
    audio: 'Lo-fi Beats · Music',
    liked: false,
    saved: false,
  },
  {
    id: 3,
    user: { username: 'react_master', avatar: 'https://i.pravatar.cc/150?img=3' },
    thumbnail: 'https://picsum.photos/400/700?random=63',
    caption: 'Building cool stuff with React 🔥 #coding #webdev',
    likes: 21000,
    comments: 567,
    shares: 230,
    audio: 'Trending Sound · Music',
    liked: false,
    saved: false,
  },
]

function formatNum(n) {
  if (n >= 1000) return (n / 1000).toFixed(1) + 'K'
  return n
}

function Reels() {
  const [reelData, setReelData] = useState(reels)
  const [current, setCurrent] = useState(0)
  const [following, setFollowing] = useState({})

  const toggle = (field) => {
    setReelData(prev => prev.map((r, i) =>
      i === current ? {
        ...r,
        [field]: !r[field],
        likes: field === 'liked' ? (r.liked ? r.likes - 1 : r.likes + 1) : r.likes,
      } : r
    ))
  }

  const toggleFollow = (id) => setFollowing(prev => ({ ...prev, [id]: !prev[id] }))

  const r = reelData[current]

  return (
    <div style={{
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      minHeight: '100vh', background: '#000', position: 'relative',
    }}>
      {/* Reel card */}
      <div style={{
        position: 'relative', width: '400px', height: '700px',
        borderRadius: '12px', overflow: 'hidden', background: '#111',
      }}>
        <img
          src={r.thumbnail}
          alt="reel"
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />

        {/* Gradient overlay */}
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(to top, rgba(0,0,0,0.8) 0%, transparent 50%)',
        }} />

        {/* Bottom info */}
        <div style={{
          position: 'absolute', bottom: '20px', left: '16px', right: '70px', color: 'white',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
            <img
              src={r.user.avatar}
              alt=""
              style={{
                width: '36px', height: '36px', borderRadius: '50%',
                border: '2px solid white', objectFit: 'cover',
              }}
            />
            <span style={{ fontWeight: 600, fontSize: '15px' }}>{r.user.username}</span>
            <button
              onClick={() => toggleFollow(r.id)}
              style={{
                padding: '4px 12px', borderRadius: '6px', border: '1px solid white',
                background: following[r.id] ? 'white' : 'transparent',
                color: following[r.id] ? 'black' : 'white',
                fontWeight: 600, fontSize: '13px', cursor: 'pointer',
              }}
            >
              {following[r.id] ? 'Following' : 'Follow'}
            </button>
          </div>
          <p style={{ margin: '0 0 8px', fontSize: '14px', lineHeight: 1.4 }}>{r.caption}</p>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px' }}>
            <i className="bi bi-music-note-beamed"></i>
            <span style={{ opacity: 0.9 }}>{r.audio}</span>
          </div>
        </div>

        {/* Right actions */}
        <div style={{
          position: 'absolute', right: '12px', bottom: '20px',
          display: 'flex', flexDirection: 'column', gap: '20px', alignItems: 'center',
        }}>
          {[
            {
              icon: r.liked ? 'bi-heart-fill' : 'bi-heart',
              color: r.liked ? '#ed4956' : 'white',
              count: formatNum(r.likes),
              action: () => toggle('liked'),
            },
            {
              icon: 'bi-chat-fill',
              color: 'white',
              count: formatNum(r.comments),
              action: null,
            },
            {
              icon: 'bi-send-fill',
              color: 'white',
              count: formatNum(r.shares),
              action: null,
            },
            {
              icon: r.saved ? 'bi-bookmark-fill' : 'bi-bookmark',
              color: 'white',
              count: null,
              action: () => toggle('saved'),
            },
          ].map((btn, i) => (
            <div
              key={i}
              onClick={btn.action}
              style={{ textAlign: 'center', cursor: btn.action ? 'pointer' : 'default', color: 'white' }}
            >
              <i className={`bi ${btn.icon}`} style={{ fontSize: '28px', color: btn.color }}></i>
              {btn.count && <p style={{ margin: '4px 0 0', fontSize: '12px', fontWeight: 600 }}>{btn.count}</p>}
            </div>
          ))}
          <div style={{ width: '36px', height: '36px', borderRadius: '4px', overflow: 'hidden', border: '2px solid white' }}>
            <img src={r.thumbnail} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
        </div>
      </div>

      {/* Up/Down nav */}
      <div style={{ position: 'absolute', right: 'calc(50% - 240px)', top: '50%', transform: 'translateY(-50%)', display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <button
          onClick={() => setCurrent(c => Math.max(0, c - 1))}
          disabled={current === 0}
          style={{
            width: '44px', height: '44px', borderRadius: '50%', border: 'none',
            background: current === 0 ? 'rgba(255,255,255,0.2)' : 'rgba(255,255,255,0.9)',
            cursor: current === 0 ? 'default' : 'pointer', fontSize: '20px',
          }}
        >
          <i className="bi bi-chevron-up"></i>
        </button>
        <button
          onClick={() => setCurrent(c => Math.min(reels.length - 1, c + 1))}
          disabled={current === reels.length - 1}
          style={{
            width: '44px', height: '44px', borderRadius: '50%', border: 'none',
            background: current === reels.length - 1 ? 'rgba(255,255,255,0.2)' : 'rgba(255,255,255,0.9)',
            cursor: current === reels.length - 1 ? 'default' : 'pointer', fontSize: '20px',
          }}
        >
          <i className="bi bi-chevron-down"></i>
        </button>
      </div>
    </div>
  )
}

export default Reels