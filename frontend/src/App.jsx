import { useEffect, useState } from 'react'
import './App.css'
import Navbar from './component/navbar'
import NoteCard from './component/Notecard'
import NoteForm from './component/NoteForm'

const API_URL = "http://localhost:3000/notes"

function App() {
  const [notes, setNotes] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [connectionStatus, setConnectionStatus] = useState('connecting')

  useEffect(() => {
    async function fetchNotes() {
      try {
        const response = await fetch(API_URL)

        if (!response.ok) {
          throw new Error("Failed to fetch notes")
        }

        const data = await response.json()

        setNotes(data)
        setError(null)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    const eventSource = new EventSource("http://localhost:3000/events")

    eventSource.onopen = () => {
      setConnectionStatus('connected')
    }

    eventSource.onmessage = (event) => {
      const data = JSON.parse(event.data)

      if (
        data.type === "connected" ||
        data.type === "note_created" ||
        data.type === "note_updated" ||
        data.type === "note_deleted"
      ) {
        fetchNotes()
      }
    }

    eventSource.onerror = () => {
      setConnectionStatus('disconnected')
    }

    fetchNotes()

    return () => {
      eventSource.close()
    }
  }, [])

  async function addNote(title, content) {
    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ title, content })
      })

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }

      return true
    } catch (error) {
      console.error("Error adding note:", error)
      return false
    }
  }

  async function deleteNote(id) {
    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE"
      })

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }
    } catch (error) {
      console.error("Error deleting note:", error)
    }
  }

  async function updateNote(id, updatedTitle, updatedContent) {
    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ title: updatedTitle, content: updatedContent })
      })

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }
    } catch (error) {
      console.error("Error updating note:", error)
    }
  }

  return (
    <div className="app-shell">
      <Navbar connectionStatus={connectionStatus} />

      <main className="app-main">
        <header className="page-heading">
          <p className="eyebrow">YOUR WORKSPACE</p>
          <h1>My Notes</h1>
          <p className="page-description">
            A quiet space for everything worth remembering.
          </p>
        </header>

        <section className="composer-panel" aria-labelledby="composer-heading">
          <div className="section-heading">
            <div>
              <h2 id="composer-heading">Create a note</h2>
              <p>Capture a thought before it slips away.</p>
            </div>
          </div>
          <NoteForm addNote={addNote} />
        </section>

        <section className="notes-section" aria-label="Your notes">
          {loading && (
            <div className="state-panel loading-state" role="status">
              <span className="loading-indicator" aria-hidden="true" />
              <span>Loading your notes...</span>
            </div>
          )}

          {error && (
            <div className="api-error" role="alert">
              <span className="api-error-title">Couldn’t load your notes</span>
              <span>{error}</span>
            </div>
          )}

          {!loading && !error && notes.length === 0 && (
            <div className="state-panel empty-state">
              <div className="empty-icon" aria-hidden="true">
                <svg viewBox="0 0 40 40" fill="none">
                  <path d="M12.5 7.5h11l7 7v18h-18v-25Z" />
                  <path d="M23.5 7.5v7h7M16.5 21h10M16.5 26h10" />
                </svg>
              </div>
              <h2>No notes yet</h2>
              <p>Your next idea can start with a note above.</p>
            </div>
          )}

          {!loading && notes.length > 0 && (
            <div className="notes-grid">
              {notes.map((note) => (
                <NoteCard
                  key={note.id}
                  id={note.id}
                  title={note.title}
                  content={note.content}
                  date={note.date}
                  onDelete={deleteNote}
                  onUpdate={updateNote}
                />
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  )
}

export default App
