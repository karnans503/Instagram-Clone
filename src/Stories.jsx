import React, { useState, useEffect, useRef } from "react";

const stories = [
  { id: 1, username: "your_story", image: "https://i.pravatar.cc/150?img=1", storyImg: "https://picsum.photos/400/700?random=71", isYou: true },
  { id: 2, username: "arun_dev", image: "https://i.pravatar.cc/150?img=2", storyImg: "https://picsum.photos/400/700?random=72" },
  { id: 3, username: "react_master", image: "https://i.pravatar.cc/150?img=3", storyImg: "https://picsum.photos/400/700?random=73" },
  { id: 4, username: "ui_king", image: "https://i.pravatar.cc/150?img=4", storyImg: "https://picsum.photos/400/700?random=74" },
  { id: 5, username: "frontend_pro", image: "https://i.pravatar.cc/150?img=5", storyImg: "https://picsum.photos/400/700?random=75" },
  { id: 6, username: "sarah_lee", image: "https://i.pravatar.cc/150?img=25", storyImg: "https://picsum.photos/400/700?random=76" },
  { id: 7, username: "john_doe", image: "https://i.pravatar.cc/150?img=12", storyImg: "https://picsum.photos/400/700?random=77" },
];

function Stories() {
  const [activeStory, setActiveStory] = useState(null);
  const [progress, setProgress] = useState(0);
  const [seen, setSeen] = useState({});
  const intervalRef = useRef(null);
  const DURATION = 5000;

  const openStory = (story) => {
    if (story.isYou) return;
    setActiveStory(story);
    setProgress(0);
    setSeen(prev => ({ ...prev, [story.id]: true }));
  };

  const closeStory = () => {
    setActiveStory(null);
    clearInterval(intervalRef.current);
  };

  const nextStory = () => {
    if (!activeStory) return;
    const idx = stories.findIndex(s => s.id === activeStory.id);
    const nonYou = stories.filter(s => !s.isYou);
    const currentNonYouIdx = nonYou.findIndex(s => s.id === activeStory.id);
    if (currentNonYouIdx < nonYou.length - 1) {
      const next = nonYou[currentNonYouIdx + 1];
      setActiveStory(next);
      setProgress(0);
      setSeen(prev => ({ ...prev, [next.id]: true }));
    } else {
      closeStory();
    }
  };

  const prevStory = () => {
    if (!activeStory) return;
    const nonYou = stories.filter(s => !s.isYou);
    const currentNonYouIdx = nonYou.findIndex(s => s.id === activeStory.id);
    if (currentNonYouIdx > 0) {
      const prev = nonYou[currentNonYouIdx - 1];
      setActiveStory(prev);
      setProgress(0);
      setSeen(prev2 => ({ ...prev2, [prev.id]: true }));
    }
  };

  useEffect(() => {
    if (!activeStory) return;
    clearInterval(intervalRef.current);
    const start = Date.now();
    intervalRef.current = setInterval(() => {
      const elapsed = Date.now() - start;
      const p = (elapsed / DURATION) * 100;
      if (p >= 100) { nextStory(); }
      else setProgress(p);
    }, 50);
    return () => clearInterval(intervalRef.current);
  }, [activeStory]);

  return (
    <>
      <div className="stories" style={{ display: 'flex', overflowX: 'auto', scrollbarWidth: 'none', gap: '12px', padding: '16px', background: 'white', borderRadius: '12px', marginBottom: '20px', border: '1px solid #dbdbdb' }}>
        {stories.map(story => (
          <div key={story.id} onClick={() => openStory(story)} style={{ textAlign: "center", cursor: story.isYou ? 'default' : 'pointer', flexShrink: 0 }}>
            <div style={{
              width: '68px', height: '68px', borderRadius: '50%', padding: '2px',
              background: seen[story.id] ? '#ccc' : story.isYou ? '#dbdbdb' : 'linear-gradient(45deg,#feda75,#d62976,#962fbf)',
            }}>
              <div style={{ width: '100%', height: '100%', borderRadius: '50%', border: '2px solid white', overflow: 'hidden', position: 'relative' }}>
                <img src={story.image} alt={story.username} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                {story.isYou && (
                  <div style={{ position: 'absolute', bottom: 0, right: 0, width: '22px', height: '22px', borderRadius: '50%', background: '#0095f6', border: '2px solid white', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <span style={{ color: 'white', fontSize: '14px', fontWeight: 'bold', lineHeight: 1 }}>+</span>
                  </div>
                )}
              </div>
            </div>
            <p style={{ fontSize: "12px", marginTop: "6px", whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', width: '68px', color: '#333' }}>{story.username}</p>
          </div>
        ))}
      </div>

      {/* Story Viewer Modal */}
      {activeStory && (
        <div onClick={closeStory} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.9)', zIndex: 2000, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div onClick={e => e.stopPropagation()} style={{ position: 'relative', width: '380px', height: '680px', borderRadius: '16px', overflow: 'hidden', background: '#111' }}>
            {/* Progress bar */}
            <div style={{ position: 'absolute', top: '12px', left: '12px', right: '12px', zIndex: 10, display: 'flex', gap: '4px' }}>
              {stories.filter(s => !s.isYou).map(s => (
                <div key={s.id} style={{ flex: 1, height: '2px', background: 'rgba(255,255,255,0.4)', borderRadius: '2px', overflow: 'hidden' }}>
                  <div style={{
                    height: '100%', background: 'white', borderRadius: '2px',
                    width: s.id === activeStory.id ? `${progress}%` : seen[s.id] && s.id < activeStory.id ? '100%' : '0%',
                    transition: s.id === activeStory.id ? 'none' : 'none',
                  }} />
                </div>
              ))}
            </div>

            {/* Header */}
            <div style={{ position: 'absolute', top: '24px', left: '16px', right: '16px', zIndex: 10, display: 'flex', alignItems: 'center', gap: '10px' }}>
              <img src={activeStory.image} alt="" style={{ width: '36px', height: '36px', borderRadius: '50%', border: '2px solid white' }} />
              <span style={{ color: 'white', fontWeight: 600, fontSize: '14px' }}>{activeStory.username}</span>
              <span style={{ color: 'rgba(255,255,255,0.7)', fontSize: '13px' }}>2h</span>
              <button onClick={closeStory} style={{ marginLeft: 'auto', background: 'none', border: 'none', color: 'white', fontSize: '22px', cursor: 'pointer', padding: 0 }}>×</button>
            </div>

            {/* Story image */}
            <img src={activeStory.storyImg} alt="story" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />

            {/* Navigation areas */}
            <div onClick={prevStory} style={{ position: 'absolute', left: 0, top: 0, width: '40%', height: '100%', cursor: 'pointer', zIndex: 5 }} />
            <div onClick={nextStory} style={{ position: 'absolute', right: 0, top: 0, width: '40%', height: '100%', cursor: 'pointer', zIndex: 5 }} />

            {/* Reply input */}
            <div style={{ position: 'absolute', bottom: '16px', left: '16px', right: '16px', zIndex: 10, display: 'flex', gap: '10px', alignItems: 'center' }}>
              <input placeholder={`Reply to ${activeStory.username}...`} style={{ flex: 1, background: 'transparent', border: '1px solid rgba(255,255,255,0.5)', borderRadius: '22px', padding: '10px 16px', color: 'white', fontSize: '14px', outline: 'none' }} />
              <i className="bi bi-send" style={{ color: 'white', fontSize: '22px', cursor: 'pointer' }}></i>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default Stories;