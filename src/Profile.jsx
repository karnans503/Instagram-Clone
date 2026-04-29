import React, { useState } from "react";

const profilePosts = [
  { id: 1, image: "https://picsum.photos/300/300?random=31", likes: 142, comments: 18 },
  { id: 2, image: "https://picsum.photos/300/300?random=32", likes: 89,  comments: 7  },
  { id: 3, image: "https://picsum.photos/300/300?random=33", likes: 210, comments: 34 },
  { id: 4, image: "https://picsum.photos/300/300?random=34", likes: 56,  comments: 5  },
  { id: 5, image: "https://picsum.photos/300/300?random=35", likes: 178, comments: 22 },
  { id: 6, image: "https://picsum.photos/300/300?random=36", likes: 95,  comments: 11 },
  { id: 7, image: "https://picsum.photos/300/300?random=37", likes: 320, comments: 41 },
  { id: 8, image: "https://picsum.photos/300/300?random=38", likes: 67,  comments: 9  },
  { id: 9, image: "https://picsum.photos/300/300?random=39", likes: 134, comments: 16 },
];

const highlights = [
  { id: 1, label: "Travel",   image: "src/assets/WhatsApp Image 2026-04-15 at 7.29.33 PM.jpeg" },
  { id: 2, label: "Food",     image: "https://i.pravatar.cc/150?img=11" },
  { id: 3, label: "Code",     image: "https://i.pravatar.cc/150?img=12" },
  { id: 4, label: "Friends",  image: "https://i.pravatar.cc/150?img=13" },
  { id: 5, label: "Moments",  image: "https://i.pravatar.cc/150?img=14" },
];

function Profile({ currentUser }) {
  const [activeTab, setActiveTab] = useState("posts");
  const [isFollowing, setIsFollowing] = useState(false);
  const [hoveredPost, setHoveredPost] = useState(null);
  const [showEditModal, setShowEditModal] = useState(false);
  const [bio, setBio] = useState("React Developer 🔥 | Building cool stuff with code 💻");

  const username = currentUser?.username || "karnan_dev";
  const fullName = currentUser?.fullName || "Arun";
  const avatar = currentUser?.avatar || `https://i.pravatar.cc/150?u=${username}`;

  return (
    <div style={{ marginLeft: "240px", padding: "40px 60px", maxWidth: "900px", width: "100%" }}>

      {/* Profile Header */}
      <div style={{ display: "flex", alignItems: "center", gap: "60px", marginBottom: "44px" }}>
        <div style={{ width: "150px", height: "150px", borderRadius: "50%", background: "linear-gradient(45deg,#feda75,#d62976,#962fbf,#4f5bd5)", padding: "3px", flexShrink: 0 }}>
          <img src='src\assets\WhatsApp Image 2026-04-15 at 7.29.33 PM.jpeg' alt="profile" style={{ width: "100%", height: "100%", borderRadius: "50%", objectFit: "cover", border: "3px solid white" }} />
        </div>

        <div style={{ flex: 1 }}>
          <div style={{ display: "flex", alignItems: "center", gap: "16px", marginBottom: "16px", flexWrap: "wrap" }}>
            <h2 style={{ margin: 0, fontWeight: 400, fontSize: "26px" }}>{username}</h2>
            <button
              onClick={() => setShowEditModal(true)}
              style={{ padding: "7px 16px", borderRadius: "8px", border: "1px solid #dbdbdb", background: "white", fontWeight: 600, fontSize: "14px", cursor: "pointer" }}
            >
              Edit profile
            </button>
            <i className="bi bi-three-dots" style={{ fontSize: "20px", cursor: "pointer" }}></i>
          </div>

          <div style={{ display: "flex", gap: "40px", marginBottom: "16px" }}>
            {[
              { label: "posts", value: "9" },
              { label: "followers", value: "1,284" },
              { label: "following", value: "342" },
            ].map(s => (
              <div key={s.label} style={{ textAlign: "center" }}>
                <span style={{ fontWeight: 700, fontSize: "16px" }}>{s.value}</span>{" "}
                <span style={{ color: "#555", fontSize: "15px" }}>{s.label}</span>
              </div>
            ))}
          </div>

          <div>
            <p style={{ margin: "0 0 4px", fontWeight: 600 }}>{fullName}</p>
            <p style={{ margin: "0 0 4px", color: "#555", whiteSpace: 'pre-line' }}>{bio}</p>
            <a href="https://github.com" style={{ color: "#00376b", fontWeight: 600, fontSize: "14px" }}>
              github.com/{username}
            </a>
          </div>
        </div>
      </div>

      {/* Story Highlights */}
      <div style={{ display: "flex", gap: "24px", marginBottom: "40px", overflowX: "auto", paddingBottom: "8px" }}>
        {highlights.map(h => (
          <div key={h.id} style={{ textAlign: "center", cursor: "pointer", flexShrink: 0 }}>
            <div style={{ width: "77px", height: "77px", borderRadius: "50%", border: "1px solid #dbdbdb", padding: "3px", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <img src={h.image} alt={h.label} style={{ width: "68px", height: "68px", borderRadius: "50%", objectFit: "cover" }} />
            </div>
            <p style={{ fontSize: "12px", marginTop: "6px", color: "#333" }}>{h.label}</p>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div style={{ display: "flex", borderTop: "1px solid #dbdbdb", marginBottom: "4px" }}>
        {[
          { key: "posts", icon: "bi-grid-3x3", label: "POSTS" },
          { key: "reels", icon: "bi-file-play-fill", label: "REELS" },
          { key: "tagged", icon: "bi-person-square", label: "TAGGED" },
        ].map(tab => (
          <button key={tab.key} onClick={() => setActiveTab(tab.key)} style={{
            flex: 1, padding: "14px 0", border: "none", background: "none", cursor: "pointer",
            fontSize: "12px", fontWeight: 600, letterSpacing: "1px",
            color: activeTab === tab.key ? "#000" : "#888",
            borderTop: activeTab === tab.key ? "1px solid #000" : "1px solid transparent",
            marginTop: "-1px", display: "flex", alignItems: "center", justifyContent: "center", gap: "6px",
          }}>
            <i className={`bi ${tab.icon}`}></i> {tab.label}
          </button>
        ))}
      </div>

      {/* Posts Grid */}
      {activeTab === "posts" && (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "3px", marginTop: "4px" }}>
          {profilePosts.map(post => (
            <div key={post.id} onMouseEnter={() => setHoveredPost(post.id)} onMouseLeave={() => setHoveredPost(null)}
              style={{ position: "relative", aspectRatio: "1", cursor: "pointer", overflow: "hidden" }}>
              <img src={post.image} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.3s", transform: hoveredPost === post.id ? "scale(1.05)" : "scale(1)" }} />
              {hoveredPost === post.id && (
                <div style={{ position: "absolute", inset: 0, backgroundColor: "rgba(0,0,0,0.35)", display: "flex", alignItems: "center", justifyContent: "center", gap: "24px", color: "white", fontWeight: 700, fontSize: "16px" }}>
                  <span><i className="bi bi-heart-fill"></i> {post.likes}</span>
                  <span><i className="bi bi-chat-fill"></i> {post.comments}</span>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {activeTab === "reels" && (
        <div style={{ textAlign: "center", padding: "60px 0", color: "#888" }}>
          <i className="bi bi-file-play" style={{ fontSize: "48px" }}></i>
          <p style={{ marginTop: "16px", fontSize: "18px", fontWeight: 600 }}>No Reels Yet</p>
        </div>
      )}
      {activeTab === "tagged" && (
        <div style={{ textAlign: "center", padding: "60px 0", color: "#888" }}>
          <i className="bi bi-person-square" style={{ fontSize: "48px" }}></i>
          <p style={{ marginTop: "16px", fontSize: "18px", fontWeight: 600 }}>No Tagged Posts</p>
        </div>
      )}

      {/* Edit Profile Modal */}
      {showEditModal && (
        <div onClick={() => setShowEditModal(false)} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div onClick={e => e.stopPropagation()} style={{ background: 'white', borderRadius: '16px', width: '500px', padding: '30px', boxShadow: '0 20px 60px rgba(0,0,0,0.3)' }}>
            <h3 style={{ margin: '0 0 24px', fontWeight: 600 }}>Edit Profile</h3>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
              <img src={avatar} alt="" style={{ width: '60px', height: '60px', borderRadius: '50%' }} />
              <div>
                <p style={{ margin: 0, fontWeight: 600 }}>{username}</p>
                <button style={{ border: 'none', background: 'none', color: '#0095f6', fontWeight: 600, cursor: 'pointer', padding: 0, fontSize: '14px' }}>Change photo</button>
              </div>
            </div>
            <label style={{ display: 'block', fontWeight: 600, marginBottom: '6px', fontSize: '14px' }}>Bio</label>
            <textarea value={bio} onChange={e => setBio(e.target.value)} maxLength={150}
              style={{ width: '100%', height: '80px', border: '1px solid #dbdbdb', borderRadius: '8px', padding: '10px', fontSize: '14px', resize: 'none', outline: 'none', boxSizing: 'border-box' }} />
            <p style={{ textAlign: 'right', fontSize: '12px', color: '#888' }}>{bio.length}/150</p>
            <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
              <button onClick={() => setShowEditModal(false)} style={{ padding: '9px 20px', border: '1px solid #dbdbdb', borderRadius: '8px', background: 'white', cursor: 'pointer', fontWeight: 600 }}>Cancel</button>
              <button onClick={() => setShowEditModal(false)} style={{ padding: '9px 20px', border: 'none', borderRadius: '8px', background: '#0095f6', color: 'white', cursor: 'pointer', fontWeight: 600 }}>Save</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Profile;