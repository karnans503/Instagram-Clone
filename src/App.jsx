import React, { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import Sidebar from './Sidebar'
import Feed from './Feed'
import Suggestions from './Suggestions'
import Profile from './Profile'
import Notifications from './Notifications'
import Explore from './Explore'
import Reels from './Reels'
import Messages from './Messages'
import Login from './Login'
import CreatePostModal from './CreatePostModal'
import SearchModal from './SearchModal'

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [currentUser, setCurrentUser] = useState(null)
  const [showCreate, setShowCreate] = useState(false)
  const [showSearch, setShowSearch] = useState(false)

  if (!isLoggedIn) {
    return <Login setIsLoggedIn={setIsLoggedIn} setCurrentUser={setCurrentUser} />
  }

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#fafafa' }}>
      <Sidebar
        onCreateClick={() => setShowCreate(true)}
        onSearchClick={() => setShowSearch(true)}
        onLogout={() => { setIsLoggedIn(false); setCurrentUser(null); }}
        currentUser={currentUser}
      />

      <div style={{ marginLeft: '240px', flex: 1 }}>
        <Routes>
          <Route path='/' element={
            <div style={{ display: 'flex', justifyContent: 'center', gap: '40px', padding: '30px 20px' }}>
              <div style={{ width: '470px' }}><Feed /></div>
              <div style={{ width: '300px' }}><Suggestions /></div>
            </div>
          } />
          <Route path='/explore' element={<Explore />} />
          <Route path='/reels' element={<Reels />} />
          <Route path='/messages' element={<Messages currentUser={currentUser} />} />
          <Route path='/notifications' element={<Notifications />} />
          <Route path='/profile' element={<Profile currentUser={currentUser} />} />
        </Routes>
      </div>

      {showCreate && <CreatePostModal onClose={() => setShowCreate(false)} currentUser={currentUser} />}
      {showSearch && <SearchModal onClose={() => setShowSearch(false)} />}
    </div>
  )
}

export default App