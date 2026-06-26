import React, { useState } from 'react'
import { type Todo, createTodo, updateTodo } from './api'

interface Props {
  existing?: Todo
  onSaved: (todo: Todo) => void
  onCancel: () => void
}

export default function TodoForm({ existing, onSaved, onCancel }: Props) {
  const [title, setTitle] = useState(existing?.title ?? '')
  const [description, setDescription] = useState(existing?.description ?? '')
  const [completed, setCompleted] = useState(existing?.completed ?? false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!title.trim()) { setError('Title is required'); return }
    setLoading(true)
    setError('')
    try {
      const payload = { title: title.trim(), description: description.trim(), completed }
      const saved = existing?.id
        ? await updateTodo(existing.id, { ...payload, id: existing.id })
        : await createTodo(payload)
      onSaved(saved)
    } catch {
      setError('Failed to save todo. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="todo-form">
      <h2>{existing ? 'Edit Todo' : 'New Todo'}</h2>
      {error && <p className="error">{error}</p>}
      <div className="field">
        <label>Title *</label>
        <input
          type="text"
          value={title}
          onChange={e => setTitle(e.target.value)}
          placeholder="What needs to be done?"
          autoFocus
        />
      </div>
      <div className="field">
        <label>Description</label>
        <textarea
          value={description}
          onChange={e => setDescription(e.target.value)}
          placeholder="Optional details..."
          rows={3}
        />
      </div>
      {existing && (
        <div className="field checkbox-field">
          <label>
            <input
              type="checkbox"
              checked={completed}
              onChange={e => setCompleted(e.target.checked)}
            />
            Mark as completed
          </label>
        </div>
      )}
      <div className="form-actions">
        <button type="submit" disabled={loading} className="btn btn-primary">
          {loading ? 'Saving…' : existing ? 'Update' : 'Create'}
        </button>
        <button type="button" onClick={onCancel} className="btn btn-secondary">
          Cancel
        </button>
      </div>
    </form>
  )
}
