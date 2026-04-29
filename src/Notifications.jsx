import React, { useState } from "react";

const allNotifications = [
  {
    id: 1,
    type: "like",
    user: "john_doe",
    avatar: "https://i.pravatar.cc/150?img=12",
    message: "liked your photo.",
    postThumb: "https://picsum.photos/50/50?random=31",
    time: "2m",
    read: false,
  },
  {
    id: 2,
    type: "follow",
    user: "sarah_lee",
    avatar: "https://i.pravatar.cc/150?img=25",
    message: "started following you.",
    postThumb: null,
    time: "15m",
    read: false,
    followed: false,
  },
  {
    id: 3,
    type: "comment",
    user: "react_master",
    avatar: "https://i.pravatar.cc/150?img=3",
    message: 'commented: "Great shot! 🔥"',
    postThumb: "https://picsum.photos/50/50?random=32",
    time: "1h",
    read: false,
  },
  {
    id: 4,
    type: "like",
    user: "ui_king",
    avatar: "https://i.pravatar.cc/150?img=4",
    message: "liked your photo.",
    postThumb: "https://picsum.photos/50/50?random=33",
    time: "3h",
    read: true,
  },
  {
    id: 5,
    type: "follow",
    user: "design_master",
    avatar: "https://i.pravatar.cc/150?img=21",
    message: "started following you.",
    postThumb: null,
    time: "5h",
    read: true,
    followed: false,
  },
  {
    id: 6,
    type: "mention",
    user: "frontend_pro",
    avatar: "https://i.pravatar.cc/150?img=5",
    message: "mentioned you in a comment.",
    postThumb: "https://picsum.photos/50/50?random=34",
    time: "1d",
    read: true,
  },
  {
    id: 7,
    type: "like",
    user: "nature_clicks",
    avatar: "https://i.pravatar.cc/150?img=24",
    message: "liked your reel.",
    postThumb: "https://picsum.photos/50/50?random=35",
    time: "2d",
    read: true,
  },
  {
    id: 8,
    type: "comment",
    user: "tech_world",
    avatar: "https://i.pravatar.cc/150?img=22",
    message: 'commented: "Keep it up! 💯"',
    postThumb: "https://picsum.photos/50/50?random=36",
    time: "3d",
    read: true,
  },
];

const iconMap = {
  like:    { icon: "bi-heart-fill",   color: "#ed4956" },
  follow:  { icon: "bi-person-fill",  color: "#0095f6" },
  comment: { icon: "bi-chat-fill",    color: "#feda75" },
  mention: { icon: "bi-at",           color: "#962fbf" },
};

function Notifications() {
  const [notifications, setNotifications] = useState(allNotifications);
  const [activeFilter, setActiveFilter] = useState("All");

  const filters = ["All", "Likes", "Comments", "Follows"];

  const filtered = notifications.filter((n) => {
    if (activeFilter === "All") return true;
    if (activeFilter === "Likes") return n.type === "like";
    if (activeFilter === "Comments") return n.type === "comment";
    if (activeFilter === "Follows") return n.type === "follow";
    return true;
  });

  const unread = notifications.filter((n) => !n.read);
  const older  = filtered.filter((n) => n.read);

  const toggleFollow = (id) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, followed: !n.followed } : n))
    );
  };

  const markAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const renderItem = (n) => (
    <div
      key={n.id}
      style={{
        display: "flex",
        alignItems: "center",
        gap: "12px",
        padding: "12px 16px",
        borderRadius: "12px",
        backgroundColor: n.read ? "transparent" : "#e8f0fe22",
        marginBottom: "4px",
        transition: "background 0.2s",
        cursor: "pointer",
      }}
      onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#f5f5f5")}
      onMouseLeave={(e) =>
        (e.currentTarget.style.backgroundColor = n.read ? "transparent" : "#e8f0fe11")
      }
    >
      {/* Avatar + type icon */}
      <div style={{ position: "relative", flexShrink: 0 }}>
        <img
          src={n.avatar}
          alt={n.user}
          style={{ width: "44px", height: "44px", borderRadius: "50%", objectFit: "cover" }}
        />
        <div style={{
          position: "absolute", bottom: "-2px", right: "-2px",
          width: "18px", height: "18px", borderRadius: "50%",
          backgroundColor: iconMap[n.type].color,
          display: "flex", alignItems: "center", justifyContent: "center",
          border: "2px solid white",
        }}>
          <i className={`bi ${iconMap[n.type].icon}`} style={{ fontSize: "8px", color: "white" }}></i>
        </div>
      </div>

      {/* Text */}
      <div style={{ flex: 1 }}>
        <p style={{ margin: 0, fontSize: "14px" }}>
          <strong>{n.user}</strong> {n.message}{" "}
          <span style={{ color: "#888", fontSize: "13px" }}>{n.time}</span>
        </p>
      </div>

      {/* Right side */}
      {n.type === "follow" ? (
        <button
          onClick={(e) => { e.stopPropagation(); toggleFollow(n.id); }}
          style={{
            padding: "6px 16px", borderRadius: "8px", fontWeight: 600,
            fontSize: "13px", cursor: "pointer", border: "1px solid #dbdbdb",
            backgroundColor: n.followed ? "white" : "#0095f6",
            color: n.followed ? "black" : "white",
            flexShrink: 0,
          }}
        >
          {n.followed ? "Following" : "Follow"}
        </button>
      ) : n.postThumb ? (
        <img
          src={n.postThumb}
          alt="post"
          style={{ width: "44px", height: "44px", objectFit: "cover",
                   borderRadius: "4px", flexShrink: 0 }}
        />
      ) : null}

      {/* Unread dot */}
      {!n.read && (
        <div style={{
          width: "8px", height: "8px", borderRadius: "50%",
          backgroundColor: "#0095f6", flexShrink: 0,
        }} />
      )}
    </div>
  );

  return (
    <div style={{ marginLeft: "240px", padding: "30px 40px", maxWidth: "680px", width: "100%" }}>

      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
        <h2 style={{ margin: 0, fontSize: "22px", fontWeight: 600 }}>Notifications</h2>
        {notifications.some((n) => !n.read) && (
          <button
            onClick={markAllRead}
            style={{
              background: "none", border: "none", color: "#0095f6",
              fontWeight: 600, fontSize: "14px", cursor: "pointer",
            }}
          >
            Mark all as read
          </button>
        )}
      </div>

      {/* Filter chips */}
      <div style={{ display: "flex", gap: "8px", marginBottom: "24px" }}>
        {filters.map((f) => (
          <button
            key={f}
            onClick={() => setActiveFilter(f)}
            style={{
              padding: "6px 16px", borderRadius: "20px", fontSize: "13px",
              fontWeight: 600, cursor: "pointer", border: "1px solid #dbdbdb",
              backgroundColor: activeFilter === f ? "#000" : "white",
              color: activeFilter === f ? "white" : "#333",
              transition: "all 0.2s",
            }}
          >
            {f}
          </button>
        ))}
      </div>

      {/* New section */}
      {unread.length > 0 && activeFilter === "All" && (
        <>
          <p style={{ fontWeight: 700, fontSize: "15px", marginBottom: "8px" }}>New</p>
          {unread.map(renderItem)}
          <p style={{ fontWeight: 700, fontSize: "15px", margin: "20px 0 8px" }}>Earlier</p>
        </>
      )}

      {/* List */}
      {(activeFilter === "All" ? older : filtered).map(renderItem)}

      {filtered.length === 0 && (
        <div style={{ textAlign: "center", padding: "60px 0", color: "#888" }}>
          <i className="bi bi-bell" style={{ fontSize: "48px" }}></i>
          <p style={{ marginTop: "16px", fontSize: "16px" }}>No notifications here</p>
        </div>
      )}
    </div>
  );
}

export default Notifications;