import { useState, useEffect, useCallback } from 'react'
import { type Todo, getTodos, deleteTodo, updateTodo } from './api'
import TodoForm from './TodoForm'
import TodoItem from './TodoItem'

type Filter = 'all' | 'active' | 'completed'

export default function App() {
  const [todos, setTodos] = useState<Todo[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [editing, setEditing] = useState<Todo | undefined>()
  const [filter, setFilter] = useState<Filter>('all')

  const fetchTodos = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      const data = await getTodos()
      setTodos(data)
    } catch {
      setError('Failed to load todos. Is the server running?')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => { fetchTodos() }, [fetchTodos])

  const handleSaved = (saved: Todo) => {
    setTodos(prev =>
      editing
        ? prev.map(t => (t.id === saved.id ? saved : t))
        : [saved, ...prev]
    )
    setShowForm(false)
    setEditing(undefined)
  }

  const handleDelete = async (id: number) => {
    if (!confirm('Delete this todo?')) return
    try {
      await deleteTodo(id)
      setTodos(prev => prev.filter(t => t.id !== id))
    } catch {
      setError('Failed to delete todo.')
    }
  }

  const handleToggle = async (todo: Todo) => {
    try {
      const updated = await updateTodo(todo.id!, { ...todo, completed: !todo.completed })
      setTodos(prev => prev.map(t => (t.id === updated.id ? updated : t)))
    } catch {
      setError('Failed to update todo.')
    }
  }

  const handleEdit = (todo: Todo) => {
    setEditing(todo)
    setShowForm(true)
  }

  const handleCancel = () => {
    setShowForm(false)
    setEditing(undefined)
  }

  const visible = todos.filter(t => {
    if (filter === 'active') return !t.completed
    if (filter === 'completed') return t.completed
    return true
  })

  const activeCount = todos.filter(t => !t.completed).length

  return (
    <div className="app">
      <header className="header">
        <h1>📝 Todo App</h1>
        <button onClick={() => setShowForm(true)} className="btn btn-primary">
          + New Todo
        </button>
      </header>

      {error && <div className="banner error">{error}</div>}

      {(showForm || editing) && (
        <div className="modal-overlay" onClick={handleCancel}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <TodoForm existing={editing} onSaved={handleSaved} onCancel={handleCancel} />
          </div>
        </div>
      )}

      <div className="filters">
        {(['all', 'active', 'completed'] as Filter[]).map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`filter-btn ${filter === f ? 'active' : ''}`}
          >
            {f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
        <span className="count">{activeCount} item{activeCount !== 1 ? 's' : ''} left</span>
      </div>

      {loading ? (
        <p className="status">Loading…</p>
      ) : visible.length === 0 ? (
        <p className="status">No todos here. Create one!</p>
      ) : (
        <div className="todo-list">
          {visible.map(todo => (
            <TodoItem
              key={todo.id}
              todo={todo}
              onEdit={handleEdit}
              onDelete={handleDelete}
              onToggle={handleToggle}
            />
          ))}
        </div>
      )}
    </div>
  )
}
