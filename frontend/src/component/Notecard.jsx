import { useState } from 'react'

function formatNoteDate(value) {
  if (!value) return 'Date unavailable'

  const dateOnly = String(value).match(/^(\d{4})-(\d{2})-(\d{2})$/)
  let date

  if (dateOnly) {
    const [, year, month, day] = dateOnly
    date = new Date(Number(year), Number(month) - 1, Number(day))

    if (
      date.getFullYear() !== Number(year) ||
      date.getMonth() !== Number(month) - 1 ||
      date.getDate() !== Number(day)
    ) {
      return 'Date unavailable'
    }
  } else {
    date = new Date(value)
  }

  if (Number.isNaN(date.getTime())) return 'Date unavailable'

  return new Intl.DateTimeFormat('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  }).format(date)
}

function NoteCard({ id, title, content, date, onDelete, onUpdate }) {
  const [isEditing, setIsEditing] = useState(false)
  const [editedTitle, setEditedTitle] = useState(title)
  const [editedContent, setEditedContent] = useState(content)

  function handleEdit() {
    setEditedTitle(title)
    setEditedContent(content)
    setIsEditing(true)
  }

  function handleCancel() {
    setEditedTitle(title)
    setEditedContent(content)
    setIsEditing(false)
  }

  return (
    <article className="note-card">
      {isEditing ? (
        <div className="edit-fields">
          <div className="form-field">
            <label htmlFor={`edit-title-${id}`}>Title</label>
            <input
              id={`edit-title-${id}`}
              type="text"
              value={editedTitle}
              onChange={(e) => setEditedTitle(e.target.value)}
            />
          </div>
          <div className="form-field">
            <label htmlFor={`edit-content-${id}`}>Content</label>
            <textarea
              id={`edit-content-${id}`}
              value={editedContent}
              onChange={(e) => setEditedContent(e.target.value)}
            />
          </div>
        </div>
      ) : (
        <>
          <h2 className="note-title">{title}</h2>
          <p className="note-content">{content}</p>
        </>
      )}

      <footer className="note-footer">
        <time className="note-date" dateTime={typeof date === 'string' ? date : undefined}>
          {formatNoteDate(date)}
        </time>

        <div className="note-actions">
          {isEditing ? (
            <>
              <button
                className="action-button save-button"
                type="button"
                onClick={() => {
                  onUpdate(id, editedTitle, editedContent)
                  setIsEditing(false)
                }}
              >
                Save
              </button>
              <button className="action-button" type="button" onClick={handleCancel}>
                Cancel
              </button>
            </>
          ) : (
            <button
              className="action-button edit-button"
              type="button"
              aria-label={`Edit ${title}`}
              onClick={handleEdit}
            >
              <span className="button-symbol" aria-hidden="true">✎</span>
              Edit
            </button>
          )}
          <button
            className="action-button delete-button"
            type="button"
            aria-label={`Delete ${title}`}
            onClick={() => onDelete(id)}
          >
            <span className="button-symbol" aria-hidden="true">×</span>
            Delete
          </button>
        </div>
      </footer>
    </article>
  )
}

export default NoteCard
