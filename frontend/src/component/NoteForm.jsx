import { useState } from 'react'

function NoteForm({ addNote }) {
  const [title, setTitle] = useState("")
  const [content, setContent] = useState("")
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState(null)

  async function handleSubmit(e) {
    e.preventDefault()
    if (submitting) return

    setSubmitting(true)
    setError(null)

    if (!title.trim() || !content.trim()) {
      setError("Please fill in both title and content.")
      setSubmitting(false)
      return
    }

    try {
      const success = await addNote(title, content)
      if (success) {
        setTitle("")
        setContent("")
      } else {
        setError("Failed to add note.")
      }
    } catch (err) {
      console.error("Error adding note:", err)
      setError("An error occurred while adding the note.")
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <form className="note-form" onSubmit={handleSubmit} noValidate>
      <div className="form-field">
        <label htmlFor="note-title">Title</label>
        <input
          id="note-title"
          type="text"
          placeholder="Give your note a title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          aria-describedby={error ? 'note-form-error' : undefined}
          aria-invalid={Boolean(error)}
          disabled={submitting}
        />
      </div>

      <div className="form-field">
        <label htmlFor="note-content">Content</label>
        <textarea
          id="note-content"
          placeholder="Write something worth remembering..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
          aria-describedby={error ? 'note-form-error' : undefined}
          aria-invalid={Boolean(error)}
          disabled={submitting}
        />
      </div>

      <div className="form-footer">
        {error && (
          <p id="note-form-error" className="form-error" role="alert">
            {error}
          </p>
        )}
        <button className="primary-button" type="submit" disabled={submitting}>
          {submitting ? 'Adding...' : 'Add note'}
        </button>
      </div>
    </form>
  )
}

export default NoteForm
