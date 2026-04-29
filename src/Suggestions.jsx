import React, { useState } from "react";


function Suggestions() {

    
  const [users, setUsers] = useState([
    {
      id: 1,
      username: "design_master",
      profile: "https://i.pravatar.cc/150?img=21",
      followed: false
    },
    {
      id: 2,
      username: "react_coder",
      profile: "https://i.pravatar.cc/150?img=22",
      followed: false
    },
    {
      id: 3,
      username: "ui_expert",
      profile: "https://i.pravatar.cc/150?img=23",
      followed: false
    },
    {
      id: 4,
      username: "nature_clicks",
      profile: "https://i.pravatar.cc/150?img=24",
      followed: false
    },
    {
      id: 5,
      username: "tech_world",
      profile: "https://i.pravatar.cc/150?img=25",
      followed: false
    }
  ]);

  const toggleFollow = (id) => {
    const updatedUsers = users.map((user) =>
      user.id === id ? { ...user, followed: !user.followed } : user
    );
    setUsers(updatedUsers);
  };

  return (
    <div className="suggestions">
      <h4>Suggestions For You</h4>

      {users.map((user) => (
        <div className="suggestion-user" key={user.id}>
          <div className="user-info">
            <img src={user.profile} alt={user.username} />
            <div>
              <p className="username">{user.username}</p>
              <p className="sub-text">Suggested for you</p>
            </div>
          </div>

          <button
            className={user.followed ? "following-btn" : "follow-btn"}
            onClick={() => toggleFollow(user.id)}
          >
            {user.followed ? "Following" : "Follow"}
          </button>
        </div>
      ))}
    </div>
    
  );
}

export default Suggestions;