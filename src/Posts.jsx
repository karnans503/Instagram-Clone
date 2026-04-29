import React, { useState, useRef } from "react";

function Posts() {
  const [posts, setPosts] = useState([
    {
      id: 1,
      user: { username: "john_doe", profile_pic: "https://i.pravatar.cc/150?img=12" },
      image: "https://picsum.photos/500/500?random=11",
      caption: "Beautiful sunset 🌄 #Nature #Photography",
      likes: 120, liked: false, saved: false,
      comments: [
        { id: 1, user: "sarah_lee", text: "Gorgeous shot! 😍", avatar: "https://i.pravatar.cc/150?img=25" },
        { id: 2, user: "react_master", text: "🔥🔥🔥", avatar: "https://i.pravatar.cc/150?img=3" },
      ],
      time: "2 hours ago",
    },
    {
      id: 2,
      user: { username: "sarah_lee", profile_pic: "https://i.pravatar.cc/150?img=25" },
      image: "https://picsum.photos/500/500?random=22",
      caption: "Morning vibes ☀️ #GoodMorning #Coffee",
      likes: 95, liked: false, saved: false,
      comments: [
        { id: 1, user: "john_doe", text: "Perfect morning! ☕", avatar: 'src/assets/WhatsApp Image 2026-04-15 at 7.29.3z3 PM.jpeg' },
      ],
      time: "5 hours ago",
    },
    {
      id: 3,
      user: { username: "react_master", profile_pic: "https://i.pravatar.cc/150?img=3" },
      image: "https://picsum.photos/500/500?random=33",
      caption: "Coding late nights 💻 #React #WebDev #Programming",
      likes: 234, liked: false, saved: false,
      comments: [],
      time: "1 day ago",
    },
  ]);

  const [showComments, setShowComments] = useState(null)
  const [commentText, setCommentText] = useState('')
  const [doubleTapAnim, setDoubleTapAnim] = useState(null)
  const lastTap = useRef({})

  const handleLike = (id) => {
    setPosts(posts.map(p =>
      p.id === id ? { ...p, liked: !p.liked, likes: p.liked ? p.likes - 1 : p.likes + 1 } : p
    ));
  };

  const handleSave = (id) => {
    setPosts(posts.map(p => p.id === id ? { ...p, saved: !p.saved } : p));
  };

  const handleDoubleTap = (id) => {
    const now = Date.now();
    if (lastTap.current[id] && now - lastTap.current[id] < 300) {
      // Double tap!
      setDoubleTapAnim(id);
      setTimeout(() => setDoubleTapAnim(null), 1000);
      setPosts(posts.map(p =>
        p.id === id && !p.liked ? { ...p, liked: true, likes: p.likes + 1 } : p
      ));
    }
    lastTap.current[id] = now;
  };

  const handleAddComment = (postId) => {
    if (!commentText.trim()) return;
    setPosts(posts.map(p =>
      p.id === postId ? {
        ...p,
        comments: [...p.comments, { id: Date.now(), user: 'karnan_dev', text: commentText.trim(), avatar: 'https://i.pravatar.cc/150?img=12' }]
      } : p
    ));
    setCommentText('');
  };

  const activePost = posts.find(p => p.id === showComments);

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", width: "100%" }}>
      {posts.map(post => (
        <div key={post.id} style={{
          background: 'white', borderRadius: '12px', marginBottom: '24px',
          width: '100%', border: '1px solid #dbdbdb', overflow: 'hidden',
        }}>
          {/* Header */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: 'space-between', padding: "12px 16px" }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div style={{ width: '42px', height: '42px', borderRadius: '50%', background: 'linear-gradient(45deg,#feda75,#d62976,#962fbf)', padding: '2px' }}>
                <img src={post.user.profile_pic} width="38" height="38" style={{ borderRadius: "50%", border: '2px solid white' }} alt="dp" />
              </div>
              <div>
                <p style={{ margin: 0, fontWeight: 600, fontSize: '14px' }}>{post.user.username}</p>
                <p style={{ margin: 0, fontSize: '12px', color: '#888' }}>{post.time}</p>
              </div>
            </div>
            <i className="bi bi-three-dots" style={{ fontSize: '18px', cursor: 'pointer', color: '#333' }}></i>
          </div>

          {/* Image with double tap */}
          <div style={{ position: 'relative', cursor: 'pointer' }} onClick={() => handleDoubleTap(post.id)}>
            <img src={post.image} alt="post" style={{ width: "100%", display: 'block', maxHeight: '500px', objectFit: 'cover' }} />
            {doubleTapAnim === post.id && (
              <div style={{
                position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center',
                pointerEvents: 'none',
              }}>
                <i className="bi bi-heart-fill" style={{ fontSize: '80px', color: 'white', filter: 'drop-shadow(0 0 10px rgba(0,0,0,0.5))', animation: 'heartPop 0.8s ease-out forwards' }}></i>
              </div>
            )}
          </div>

          {/* Actions */}
          <div style={{ padding: "12px 16px" }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
              <div style={{ display: 'flex', gap: '16px' }}>
                <i
                  className={post.liked ? "bi bi-heart-fill" : "bi bi-heart"}
                  onClick={() => handleLike(post.id)}
                  style={{ fontSize: '26px', cursor: 'pointer', color: post.liked ? '#ed4956' : '#333', transition: 'transform 0.15s', transform: post.liked ? 'scale(1.1)' : 'scale(1)' }}
                ></i>
                <i className="bi bi-chat" onClick={() => setShowComments(post.id)} style={{ fontSize: '26px', cursor: 'pointer', color: '#333' }}></i>
                <i className="bi bi-send" style={{ fontSize: '24px', cursor: 'pointer', color: '#333' }}></i>
              </div>
              <i
                className={post.saved ? "bi bi-bookmark-fill" : "bi bi-bookmark"}
                onClick={() => handleSave(post.id)}
                style={{ fontSize: '26px', cursor: 'pointer', color: '#333' }}
              ></i>
            </div>

            <p style={{ fontWeight: "700", margin: "0 0 6px", fontSize: '14px' }}>{post.likes.toLocaleString()} likes</p>
            <p style={{ margin: "0 0 4px", fontSize: '14px', lineHeight: 1.4 }}>
              <strong>{post.user.username}</strong> {post.caption}
            </p>
            {post.comments.length > 0 && (
              <p onClick={() => setShowComments(post.id)} style={{ color: '#888', fontSize: '14px', cursor: 'pointer', margin: '4px 0' }}>
                View all {post.comments.length} comment{post.comments.length !== 1 ? 's' : ''}
              </p>
            )}

            {/* Inline comment input */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginTop: '10px', borderTop: '1px solid #f0f0f0', paddingTop: '10px' }}>
              <img src="https://i.pravatar.cc/150?img=12" alt="" style={{ width: '28px', height: '28px', borderRadius: '50%' }} />
              <input
                placeholder="Add a comment..."
                style={{ flex: 1, border: 'none', outline: 'none', fontSize: '14px', color: '#333' }}
                onKeyDown={e => { if (e.key === 'Enter') { handleAddComment(post.id); e.target.value = ''; } }}
                onChange={e => setCommentText(e.target.value)}
              />
              <span onClick={() => handleAddComment(post.id)} style={{ color: '#0095f6', fontWeight: 600, fontSize: '14px', cursor: 'pointer' }}>Post</span>
            </div>
          </div>
        </div>
      ))}

      {/* Comments Modal */}
      {showComments && activePost && (
        <div onClick={() => setShowComments(null)} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.65)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div onClick={e => e.stopPropagation()} style={{ background: 'white', borderRadius: '16px', width: '800px', height: '550px', display: 'flex', overflow: 'hidden', boxShadow: '0 20px 60px rgba(0,0,0,0.3)' }}>
            <img src={activePost.image} alt="" style={{ width: '400px', objectFit: 'cover' }} />
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
              {/* Modal header */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '14px 16px', borderBottom: '1px solid #dbdbdb' }}>
                <img src={activePost.user.profile_pic} alt="" style={{ width: '36px', height: '36px', borderRadius: '50%' }} />
                <span style={{ fontWeight: 600, fontSize: '14px' }}>{activePost.user.username}</span>
              </div>
              {/* Comments list */}
              <div style={{ flex: 1, overflowY: 'auto', padding: '16px' }}>
                <div style={{ display: 'flex', gap: '12px', marginBottom: '16px' }}>
                  <img src={activePost.user.profile_pic} alt="" style={{ width: '36px', height: '36px', borderRadius: '50%', flexShrink: 0 }} />
                  <div>
                    <p style={{ margin: 0, fontSize: '14px' }}><strong>{activePost.user.username}</strong> {activePost.caption}</p>
                  </div>
                </div>
                {activePost.comments.map(c => (
                  <div key={c.id} style={{ display: 'flex', gap: '12px', marginBottom: '14px' }}>
                    <img src={c.avatar} alt="" style={{ width: '32px', height: '32px', borderRadius: '50%', flexShrink: 0 }} />
                    <div>
                      <p style={{ margin: 0, fontSize: '14px' }}><strong>{c.user}</strong> {c.text}</p>
                    </div>
                  </div>
                ))}
              </div>
              {/* Actions */}
              <div style={{ borderTop: '1px solid #dbdbdb', padding: '12px 16px' }}>
                <div style={{ display: 'flex', gap: '16px', marginBottom: '8px' }}>
                  <i className={activePost.liked ? "bi bi-heart-fill" : "bi bi-heart"} onClick={() => handleLike(activePost.id)} style={{ fontSize: '24px', cursor: 'pointer', color: activePost.liked ? '#ed4956' : '#333' }}></i>
                  <i className="bi bi-chat" style={{ fontSize: '24px', color: '#333' }}></i>
                  <i className="bi bi-send" style={{ fontSize: '22px', color: '#333' }}></i>
                </div>
                <p style={{ margin: '0 0 8px', fontWeight: 700, fontSize: '14px' }}>{activePost.likes.toLocaleString()} likes</p>
              </div>
              {/* Comment input */}
              <div style={{ borderTop: '1px solid #dbdbdb', padding: '12px 16px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                <input
                  placeholder="Add a comment..."
                  value={commentText}
                  onChange={e => setCommentText(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && handleAddComment(activePost.id)}
                  style={{ flex: 1, border: 'none', outline: 'none', fontSize: '14px' }}
                />
                <button onClick={() => handleAddComment(activePost.id)} style={{ border: 'none', background: 'none', color: '#0095f6', fontWeight: 700, cursor: 'pointer', fontSize: '14px' }}>Post</button>
              </div>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes heartPop {
          0% { opacity: 0; transform: scale(0.5); }
          50% { opacity: 1; transform: scale(1.2); }
          100% { opacity: 0; transform: scale(1); }
        }
      `}</style>
    </div>
  );
}

export default Posts;