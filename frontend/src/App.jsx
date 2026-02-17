import { useState } from 'react'
import './App.css'
import Popup from './Popup'

function App() {
  const [email, setEmail] = useState('')
  const [articleUrl, setArticleUrl] = useState('')
  const [sessionId, setSessionId] = useState('')
  const [loading, setLoading] = useState(false)
  const [popup, setPopup] = useState(null)

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!email || !articleUrl || !sessionId) {
      setPopup({
        type: 'error',
        title: 'Missing Fields',
        message: 'Please fill in all fields.'
      })
      return
    }

    setLoading(true)

    try {
      const res = await fetch('http://0.0.0.0:5679/ai-summarization', {
        method: 'POST',
        headers: {
          'accept': 'application/json',
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          email: email,
          article_url: articleUrl,
          session_id: sessionId
        })
      })

      const data = await res.json()

      if (data.proxied_status === 200) {
        setPopup({
          type: 'success',
          title: 'Request Submitted! ✉️',
          message: 'An email will be sent to you which contains article summarization and insights.'
        })
        setEmail('')
        setArticleUrl('')
        setSessionId('')
      } else {
        setPopup({
          type: 'error',
          title: 'Server Error',
          message: 'Something went wrong. Please try again later.'
        })
      }
    } catch (error) {
      console.error('Error:', error)
      setPopup({
        type: 'error',
        title: 'Server Error',
        message: 'Could not reach the server. Please try again later.'
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container">
      <div className="card">
        <h1>AI Article Summarizer</h1>
        <p className="subtitle">Get article insights delivered to your inbox</p>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="url">Article URL</label>
            <input
              id="url"
              type="url"
              placeholder="https://example.com/article"
              value={articleUrl}
              onChange={(e) => setArticleUrl(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="session">Session ID</label>
            <input
              id="session"
              type="text"
              placeholder="e.g. id_113"
              value={sessionId}
              onChange={(e) => setSessionId(e.target.value)}
              required
            />
          </div>

          <button type="submit" disabled={loading} className="submit-btn">
            {loading ? 'Submitting...' : 'Summarize Article'}
          </button>
        </form>
      </div>

      {popup && <Popup popup={popup} onClose={() => setPopup(null)} />}
    </div>
  )
}

export default App
