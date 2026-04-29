import React, { useState, useRef, useEffect } from 'react'

const API_URL = "https://api.anthropic.com/v1/messages";

const conversations = [
  {
    id: 1,
    user: { username: 'john_doe', avatar: 'https://i.pravatar.cc/150?img=12', online: true },
    messages: [
      { id: 1, from: 'them', text: 'Hey! Saw your latest post 🔥', time: '10:30 AM' },
      { id: 2, from: 'me', text: 'Thanks man! Really happy with how it turned out', time: '10:32 AM' },
      { id: 3, from: 'them', text: 'What camera do you use?', time: '10:33 AM' },
    ],
    unread: 1,
  },
  {
    id: 2,
    user: { username: 'sarah_lee', avatar: 'https://i.pravatar.cc/150?img=25', online: true },
    messages: [
      { id: 1, from: 'them', text: 'Can we collaborate on a project?', time: 'Yesterday' },
      { id: 2, from: 'me', text: 'Sure! DM me the details', time: 'Yesterday' },
    ],
    unread: 0,
  },
  {
    id: 3,
    user: { username: 'react_master', avatar: 'https://i.pravatar.cc/150?img=3', online: false },
    messages: [
      { id: 1, from: 'them', text: 'Loved your React tutorial!', time: 'Mon' },
    ],
    unread: 0,
  },
  {
    id: 4,
    user: { username: 'design_master', avatar: 'https://i.pravatar.cc/150?img=21', online: false },
    messages: [
      { id: 1, from: 'me', text: 'Nice portfolio btw!', time: 'Sun' },
      { id: 2, from: 'them', text: 'Thank you so much! 🙏', time: 'Sun' },
    ],
    unread: 0,
  },
  {
    id: 5,
    user: { username: 'frontend_pro', avatar: 'https://i.pravatar.cc/150?img=5', online: true },
    messages: [
      { id: 1, from: 'them', text: 'Got the job! Thanks for the tips 🎉', time: 'Sat' },
    ],
    unread: 2,
  },
]

function Messages({ currentUser }) {
  const [chats, setChats] = useState(conversations)
  const [activeId, setActiveId] = useState(1)
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const [isAILoading, setIsAILoading] = useState(false)
  const [smartReplies, setSmartReplies] = useState([])
  const [showEmojiPicker, setShowEmojiPicker] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const bottomRef = useRef()
  const inputRef = useRef()
  const replyTimerRef = useRef(null)
  const pendingMessagesRef = useRef([])

  const active = chats.find(c => c.id === activeId)
  const myUsername = currentUser?.username || 'karnan_dev'
  const myAvatar = currentUser?.avatar || 'https://i.pravatar.cc/150?img=12'

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [activeId, active?.messages?.length])

  useEffect(() => {
    // Generate smart replies when new message arrives from them
    const msgs = active?.messages || []
    const lastMsg = msgs[msgs.length - 1]
    if (lastMsg?.from === 'them') {
      generateSmartReplies(lastMsg.text)
    } else {
      setSmartReplies([])
    }
  }, [activeId, active?.messages?.length])

  const generateSmartReplies = async (theirMessage) => {
    setIsAILoading(true)
    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          messages: [{
            role: "user",
            content: `You are helping someone reply to an Instagram DM. The message they received is: "${theirMessage}"

Generate exactly 3 short, natural, casual Instagram DM reply suggestions.
- Mix Tanglish (Tamil + English) and English naturally — like how real Tamil friends text each other
- Examples of Tanglish style: "Ayyo seriously ah? 😂", "Machan that's fire da 🔥", "Adei nice ah iruku!", "Dei come on la 😅", "Seri seri noted 😄"
- Keep each reply under 10 words
- Each reply must be DIFFERENT in tone: one enthusiastic/hype, one chill/casual, one question or witty
- NEVER repeat the same words or phrases across the 3 replies
- Include emojis where natural
- Return ONLY a JSON array of 3 strings, nothing else. Example: ["reply1", "reply2", "reply3"]`
          }]
        })
      });
      const data = await response.json();
      const text = data.content?.[0]?.text || '[]';
      const clean = text.replace(/```json|```/g, '').trim();
      const replies = JSON.parse(clean);
      setSmartReplies(Array.isArray(replies) ? replies.slice(0, 3) : []);
    } catch (e) {
      setSmartReplies(['😊 Got it!', 'Sure thing!', 'That\'s great! 🙌']);
    }
    setIsAILoading(false)
  }

  const getAIReply = async (userMessage, chatHistory) => {
    // Build full conversation as proper message turns for better context
    const historyMessages = chatHistory.slice(-10).map(m => ({
      role: m.from === 'me' ? 'user' : 'assistant',
      content: m.text
    }))

    // Merge consecutive same-role messages to avoid API errors
    const mergedHistory = []
    for (const msg of historyMessages) {
      const last = mergedHistory[mergedHistory.length - 1]
      if (last && last.role === msg.role) {
        last.content += '\n' + msg.content
      } else {
        mergedHistory.push({ ...msg })
      }
    }

    // Ensure conversation starts with 'user' role
    while (mergedHistory.length > 0 && mergedHistory[0].role === 'assistant') {
      mergedHistory.shift()
    }

    // If history already ends with the latest user message, don't duplicate
    const lastInHistory = mergedHistory[mergedHistory.length - 1]
    if (!lastInHistory || lastInHistory.role !== 'user' || !lastInHistory.content.includes(userMessage)) {
      mergedHistory.push({ role: 'user', content: userMessage })
    }

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          system: `You are ${active.user.username}, a close Tamil friend chatting on Instagram DM with ${myUsername}.

Respond EXACTLY like a real Tamil friend texting — casual, warm, and contextual.
- READ the full conversation carefully and reply meaningfully to what was actually said
- Mix Tanglish and English naturally: "Machan serious ah? 😂", "Adei super da 🔥", "Ayyo come on la 😅", "Dei noted bro!", "Seri seri 😄", "Enna da ithu 😭", "Yov that's crazy 🤯"
- Keep it short: 1-2 sentences max
- React to the CONTENT of the message — if they shared news, react to it; if they asked a question, answer it; if they're excited, match the energy
- NEVER give a generic reply like "cool", "nice", "ok" alone — always add something specific
- Use emojis naturally where they fit
- DO NOT use quotation marks or labels — just reply text`,
          messages: mergedHistory
        })
      });
      const data = await response.json();
      return data.content?.[0]?.text?.trim() || "Ayyo seriously ah 😂";
    } catch {
      const fallbacks = ["Machan that's wild da 🤯", "Adei super ah iruku 🔥", "Haha dei come on la 😂", "For real bro! 💯", "Ayyo neenga thaan 😄"];
      return fallbacks[Math.floor(Math.random() * fallbacks.length)];
    }
  }

  const sendMessage = async (text = null) => {
    const msgText = text || input.trim()
    if (!msgText) return

    const newMsg = { id: Date.now(), from: 'me', text: msgText, time: formatTime() }
    setChats(prev => prev.map(c =>
      c.id === activeId ? { ...c, messages: [...c.messages, newMsg] } : c
    ))
    setInput('')
    setSmartReplies([])

    // Accumulate all messages sent in quick succession
    pendingMessagesRef.current.push(msgText)

    // Clear existing timer — reset the debounce window
    if (replyTimerRef.current) {
      clearTimeout(replyTimerRef.current)
    }

    // Only reply after user stops sending for 1.5 seconds
    replyTimerRef.current = setTimeout(async () => {
      const allPending = pendingMessagesRef.current.join('\n')
      pendingMessagesRef.current = []

      setIsTyping(true)
      setChats(prev => {
        const currentChat = prev.find(c => c.id === activeId)
        const currentMessages = currentChat?.messages || []
        const delay = 800 + Math.random() * 1000
        setTimeout(async () => {
          const replyText = await getAIReply(allPending, currentMessages)
          setIsTyping(false)
          const reply = { id: Date.now() + 1, from: 'them', text: replyText, time: 'Just now' }
          setChats(p => p.map(c =>
            c.id === activeId ? { ...c, messages: [...c.messages, reply] } : c
          ))
        }, delay)
        return prev
      })
    }, 1500)
  }

  const formatTime = () => {
    const now = new Date()
    return now.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true })
  }

  const selectChat = (id) => {
    setActiveId(id)
    setSmartReplies([])
    setChats(prev => prev.map(c => c.id === id ? { ...c, unread: 0 } : c))
  }

  const filteredChats = chats.filter(c => 
    c.user.username.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const emojis = ['❤️','😂','😍','🔥','👏','😮','😢','😡','👍','🙏','💯','🎉','😊','🤔','😎']

  return (
    <div style={{ display: 'flex', height: '100vh', background: 'white' }}>
      {/* Sidebar */}
      <div style={{ width: '340px', borderRight: '1px solid #dbdbdb', display: 'flex', flexDirection: 'column' }}>
        <div style={{ padding: '20px 20px 10px', borderBottom: '1px solid #dbdbdb' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <h3 style={{ margin: 0, fontWeight: 700, fontSize: '18px' }}>{myUsername}</h3>
            <i className="bi bi-pencil-square" style={{ fontSize: '20px', cursor: 'pointer' }}></i>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', background: '#efefef', borderRadius: '10px', padding: '8px 12px' }}>
            <i className="bi bi-search" style={{ color: '#888', fontSize: '14px' }}></i>
            <input
              type="text"
              placeholder="Search"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              style={{ border: 'none', background: 'transparent', outline: 'none', fontSize: '14px', flex: 1 }}
            />
          </div>
        </div>

        <div style={{ overflowY: 'auto', flex: 1 }}>
          <p style={{ padding: '12px 20px 4px', fontWeight: 700, fontSize: '14px', margin: 0 }}>Messages</p>
          {filteredChats.map(chat => (
            <div
              key={chat.id}
              onClick={() => selectChat(chat.id)}
              style={{
                display: 'flex', alignItems: 'center', gap: '12px',
                padding: '10px 20px', cursor: 'pointer',
                background: activeId === chat.id ? '#f5f5f5' : 'transparent',
                transition: 'background 0.15s',
              }}
              onMouseEnter={e => { if (activeId !== chat.id) e.currentTarget.style.background = '#fafafa' }}
              onMouseLeave={e => { if (activeId !== chat.id) e.currentTarget.style.background = 'transparent' }}
            >
              <div style={{ position: 'relative', flexShrink: 0 }}>
                <img src={chat.user.avatar} alt="" style={{ width: '56px', height: '56px', borderRadius: '50%', objectFit: 'cover' }} />
                {chat.user.online && (
                  <div style={{ position: 'absolute', bottom: '2px', right: '2px', width: '14px', height: '14px', borderRadius: '50%', background: '#58c322', border: '2px solid white' }} />
                )}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <p style={{ margin: 0, fontWeight: chat.unread ? 700 : 600, fontSize: '14px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {chat.user.username}
                  </p>
                  <span style={{ fontSize: '12px', color: '#888', flexShrink: 0, marginLeft: '4px' }}>
                    {chat.messages[chat.messages.length - 1]?.time}
                  </span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <p style={{ margin: 0, fontSize: '13px', color: chat.unread ? '#000' : '#888', fontWeight: chat.unread ? 600 : 400, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: '180px' }}>
                    {chat.messages[chat.messages.length - 1]?.text}
                  </p>
                  {chat.unread > 0 && (
                    <div style={{ width: '18px', height: '18px', borderRadius: '50%', background: '#0095f6', color: 'white', fontSize: '11px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, flexShrink: 0 }}>
                      {chat.unread}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Chat area */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        {/* Chat header */}
        <div style={{ padding: '16px 20px', borderBottom: '1px solid #dbdbdb', display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{ position: 'relative' }}>
            <img src={active.user.avatar} alt="" style={{ width: '42px', height: '42px', borderRadius: '50%', objectFit: 'cover' }} />
            {active.user.online && (
              <div style={{ position: 'absolute', bottom: '1px', right: '1px', width: '12px', height: '12px', borderRadius: '50%', background: '#58c322', border: '2px solid white' }} />
            )}
          </div>
          <div>
            <p style={{ margin: 0, fontWeight: 600, fontSize: '15px' }}>{active.user.username}</p>
            <p style={{ margin: 0, fontSize: '13px', color: '#888' }}>
              {active.user.online ? '🟢 Active now' : 'Active recently'}
            </p>
          </div>
          <div style={{ marginLeft: 'auto', display: 'flex', gap: '16px', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '4px', background: '#f0f9ff', padding: '4px 10px', borderRadius: '20px', border: '1px solid #0095f620' }}>
              <span style={{ fontSize: '11px', color: '#0095f6', fontWeight: 600 }}>✨ AI Replies ON</span>
            </div>
            <i className="bi bi-telephone" style={{ fontSize: '22px', cursor: 'pointer' }}></i>
            <i className="bi bi-camera-video" style={{ fontSize: '22px', cursor: 'pointer' }}></i>
            <i className="bi bi-info-circle" style={{ fontSize: '22px', cursor: 'pointer' }}></i>
          </div>
        </div>

        {/* Messages */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '20px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {active.messages.map(msg => (
            <div key={msg.id} style={{ display: 'flex', justifyContent: msg.from === 'me' ? 'flex-end' : 'flex-start', alignItems: 'flex-end', gap: '8px' }}>
              {msg.from === 'them' && (
                <img src={active.user.avatar} alt="" style={{ width: '28px', height: '28px', borderRadius: '50%', objectFit: 'cover', flexShrink: 0 }} />
              )}
              {msg.from === 'me' && (
                <span style={{ fontSize: '11px', color: '#aaa', alignSelf: 'center' }}>{msg.time}</span>
              )}
              <div style={{
                maxWidth: '60%', padding: '10px 14px', borderRadius: '22px',
                background: msg.from === 'me' ? '#0095f6' : '#efefef',
                color: msg.from === 'me' ? 'white' : 'black',
                fontSize: '14px', lineHeight: 1.4,
              }}>
                {msg.text}
              </div>
              {msg.from === 'them' && (
                <span style={{ fontSize: '11px', color: '#aaa', alignSelf: 'center' }}>{msg.time}</span>
              )}
            </div>
          ))}

          {isTyping && (
            <div style={{ display: 'flex', alignItems: 'flex-end', gap: '8px' }}>
              <img src={active.user.avatar} alt="" style={{ width: '28px', height: '28px', borderRadius: '50%', objectFit: 'cover' }} />
              <div style={{ background: '#efefef', borderRadius: '22px', padding: '12px 16px', display: 'flex', gap: '4px' }}>
                {[0, 1, 2].map(i => (
                  <div key={i} style={{ width: '7px', height: '7px', borderRadius: '50%', background: '#888', animation: `bounce 1s ease-in-out ${i * 0.2}s infinite` }} />
                ))}
              </div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        {/* Smart Replies */}
        {(smartReplies.length > 0 || isAILoading) && (
          <div style={{ padding: '8px 20px', display: 'flex', gap: '8px', alignItems: 'center', overflowX: 'auto', borderTop: '1px solid #f0f0f0' }}>
            <span style={{ fontSize: '12px', color: '#888', flexShrink: 0, display: 'flex', alignItems: 'center', gap: '4px' }}>
              ✨ Smart:
            </span>
            {isAILoading ? (
              <div style={{ display: 'flex', gap: '8px' }}>
                {[1,2,3].map(i => (
                  <div key={i} style={{ height: '32px', width: `${60 + i*20}px`, borderRadius: '16px', background: 'linear-gradient(90deg,#f0f0f0 25%,#e0e0e0 50%,#f0f0f0 75%)', backgroundSize: '200% 100%', animation: 'shimmer 1.5s infinite' }} />
                ))}
              </div>
            ) : smartReplies.map((reply, i) => (
              <button
                key={i}
                onClick={() => sendMessage(reply)}
                style={{
                  padding: '6px 14px', borderRadius: '16px', border: '1px solid #0095f640',
                  background: '#f0f9ff', color: '#0095f6', fontSize: '13px',
                  cursor: 'pointer', whiteSpace: 'nowrap', fontWeight: 500,
                  transition: 'all 0.2s',
                }}
                onMouseEnter={e => { e.target.style.background = '#0095f6'; e.target.style.color = 'white'; }}
                onMouseLeave={e => { e.target.style.background = '#f0f9ff'; e.target.style.color = '#0095f6'; }}
              >
                {reply}
              </button>
            ))}
          </div>
        )}

        {/* Emoji picker */}
        {showEmojiPicker && (
          <div style={{ padding: '12px 20px', borderTop: '1px solid #dbdbdb', display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            {emojis.map(e => (
              <span key={e} onClick={() => { setInput(prev => prev + e); setShowEmojiPicker(false); inputRef.current?.focus(); }}
                style={{ fontSize: '22px', cursor: 'pointer', transition: 'transform 0.1s' }}
                onMouseEnter={ev => ev.target.style.transform = 'scale(1.3)'}
                onMouseLeave={ev => ev.target.style.transform = 'scale(1)'}
              >{e}</span>
            ))}
          </div>
        )}

        {/* Input */}
        <div style={{ padding: '12px 20px', borderTop: '1px solid #dbdbdb', display: 'flex', alignItems: 'center', gap: '12px' }}>
          <i className="bi bi-emoji-smile" onClick={() => setShowEmojiPicker(!showEmojiPicker)}
            style={{ fontSize: '24px', cursor: 'pointer', color: showEmojiPicker ? '#0095f6' : '#555' }}></i>
          <div style={{ flex: 1, display: 'flex', alignItems: 'center', border: '1px solid #dbdbdb', borderRadius: '22px', padding: '8px 16px' }}>
            <input
              ref={inputRef}
              type="text"
              placeholder="Message..."
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && sendMessage()}
              style={{ flex: 1, border: 'none', outline: 'none', fontSize: '14px' }}
            />
            {input ? (
              <button onClick={() => sendMessage()} style={{ border: 'none', background: 'none', color: '#0095f6', fontWeight: 700, cursor: 'pointer', fontSize: '14px' }}>
                Send
              </button>
            ) : (
              <>
                <i className="bi bi-mic" style={{ fontSize: '20px', cursor: 'pointer', color: '#555', marginRight: '12px' }}></i>
                <i className="bi bi-image" style={{ fontSize: '20px', cursor: 'pointer', color: '#555', marginRight: '12px' }}></i>
                <i className="bi bi-heart" style={{ fontSize: '20px', cursor: 'pointer', color: '#555' }}></i>
              </>
            )}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes bounce { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-4px); } }
        @keyframes shimmer { 0% { background-position: -200% 0; } 100% { background-position: 200% 0; } }
      `}</style>
    </div>
  )
}

export default Messages