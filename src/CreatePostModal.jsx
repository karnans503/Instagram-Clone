import React, { useState, useRef } from 'react'

function CreatePostModal({ onClose }) {
  const [step, setStep] = useState('upload') // upload | preview | caption
  const [imagePreview, setImagePreview] = useState(null)
  const [caption, setCaption] = useState('')
  const [posted, setPosted] = useState(false)
  const fileRef = useRef()

  const handleFile = (e) => {
    const file = e.target.files[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = (ev) => {
      setImagePreview(ev.target.result)
      setStep('preview')
    }
    reader.readAsDataURL(file)
  }

  const handleDrop = (e) => {
    e.preventDefault()
    const file = e.dataTransfer.files[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = (ev) => {
      setImagePreview(ev.target.result)
      setStep('preview')
    }
    reader.readAsDataURL(file)
  }

  const handleShare = () => {
    setPosted(true)
    setTimeout(() => onClose(), 1800)
  }

  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.65)',
        zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}
    >
      <div
        onClick={e => e.stopPropagation()}
        style={{
          background: 'white', borderRadius: '16px',
          width: step === 'caption' ? '740px' : '500px',
          overflow: 'hidden', boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
          transition: 'width 0.3s',
        }}
      >
        {/* Header */}
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '14px 20px', borderBottom: '1px solid #dbdbdb',
        }}>
          {step !== 'upload' && (
            <i
              className="bi bi-arrow-left"
              onClick={() => setStep(step === 'caption' ? 'preview' : 'upload')}
              style={{ fontSize: '20px', cursor: 'pointer' }}
            ></i>
          )}
          <h3 style={{ margin: 0, fontSize: '16px', fontWeight: 600, flex: 1, textAlign: 'center' }}>
            {posted ? 'Your post has been shared!' : step === 'upload' ? 'Create new post' : step === 'preview' ? 'Crop' : 'Create new post'}
          </h3>
          {step === 'preview' && (
            <button
              onClick={() => setStep('caption')}
              style={{ border: 'none', background: 'none', color: '#0095f6', fontWeight: 600, cursor: 'pointer', fontSize: '15px' }}
            >
              Next
            </button>
          )}
          {step === 'caption' && (
            <button
              onClick={handleShare}
              style={{ border: 'none', background: 'none', color: '#0095f6', fontWeight: 600, cursor: 'pointer', fontSize: '15px' }}
            >
              Share
            </button>
          )}
          {step === 'upload' && (
            <i className="bi bi-x-lg" onClick={onClose} style={{ fontSize: '18px', cursor: 'pointer' }}></i>
          )}
        </div>

        {posted ? (
          <div style={{ padding: '60px', textAlign: 'center' }}>
            <div style={{
              width: '80px', height: '80px', borderRadius: '50%',
              border: '3px solid #3897f0', display: 'flex',
              alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px',
              animation: 'spin 0.5s ease-out',
            }}>
              <i className="bi bi-check2" style={{ fontSize: '36px', color: '#3897f0' }}></i>
            </div>
            <p style={{ fontWeight: 600, fontSize: '18px' }}>Your post has been shared.</p>
          </div>
        ) : step === 'upload' ? (
          <div
            onDragOver={e => e.preventDefault()}
            onDrop={handleDrop}
            style={{
              padding: '60px', textAlign: 'center', minHeight: '400px',
              display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
              border: '2px dashed #dbdbdb', margin: '20px', borderRadius: '12px',
            }}
          >
            <i className="bi bi-images" style={{ fontSize: '60px', color: '#888', marginBottom: '20px' }}></i>
            <p style={{ fontSize: '20px', fontWeight: 400, marginBottom: '8px' }}>Drag photos and videos here</p>
            <button
              onClick={() => fileRef.current.click()}
              style={{
                marginTop: '16px', padding: '8px 20px', background: '#0095f6',
                color: 'white', border: 'none', borderRadius: '8px', fontWeight: 600,
                fontSize: '14px', cursor: 'pointer',
              }}
            >
              Select from computer
            </button>
            <input ref={fileRef} type="file" accept="image/*" style={{ display: 'none' }} onChange={handleFile} />
          </div>
        ) : step === 'preview' ? (
          <div style={{ position: 'relative', width: '100%', paddingTop: '100%', background: '#000' }}>
            <img
              src={imagePreview}
              alt="preview"
              style={{
                position: 'absolute', inset: 0, width: '100%', height: '100%',
                objectFit: 'contain',
              }}
            />
          </div>
        ) : (
          <div style={{ display: 'flex' }}>
            <img
              src={imagePreview}
              alt="preview"
              style={{ width: '380px', height: '380px', objectFit: 'cover', flexShrink: 0 }}
            />
            <div style={{ flex: 1, padding: '16px', borderLeft: '1px solid #dbdbdb' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '14px' }}>
                <img
                  src="https://i.pravatar.cc/150?img=12"
                  alt="me"
                  style={{ width: '32px', height: '32px', borderRadius: '50%' }}
                />
                <span style={{ fontWeight: 600, fontSize: '14px' }}>karnan_dev</span>
              </div>
              <textarea
                autoFocus
                placeholder="Write a caption..."
                value={caption}
                onChange={e => setCaption(e.target.value)}
                maxLength={2200}
                style={{
                  width: '100%', border: 'none', outline: 'none', resize: 'none',
                  fontSize: '15px', height: '180px', fontFamily: 'inherit',
                }}
              />
              <div style={{ textAlign: 'right', color: '#888', fontSize: '12px', borderTop: '1px solid #dbdbdb', paddingTop: '8px' }}>
                {caption.length}/2,200
              </div>
              <div style={{ marginTop: '12px', borderTop: '1px solid #dbdbdb', paddingTop: '12px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', cursor: 'pointer' }}>
                  <span style={{ fontSize: '15px' }}>Add location</span>
                  <i className="bi bi-geo-alt" style={{ color: '#888' }}></i>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', borderTop: '1px solid #efefef', cursor: 'pointer' }}>
                  <span style={{ fontSize: '15px' }}>Accessibility</span>
                  <i className="bi bi-chevron-down" style={{ color: '#888' }}></i>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', borderTop: '1px solid #efefef', cursor: 'pointer' }}>
                  <span style={{ fontSize: '15px' }}>Advanced settings</span>
                  <i className="bi bi-chevron-down" style={{ color: '#888' }}></i>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default CreatePostModal