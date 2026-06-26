import { type Todo } from './api'

interface Props {
  todo: Todo
  onEdit: (todo: Todo) => void
  onDelete: (id: number) => void
  onToggle: (todo: Todo) => void
}

export default function TodoItem({ todo, onEdit, onDelete, onToggle }: Props) {
  const date = todo.createdAt
    ? new Date(todo.createdAt).toLocaleDateString()
    : ''

  return (
    <div className={`todo-item ${todo.completed ? 'completed' : ''}`}>
      <div className="todo-check">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo)}
          title="Toggle completion"
        />
      </div>
      <div className="todo-content">
        <p className="todo-title">{todo.title}</p>
        {todo.description && <p className="todo-desc">{todo.description}</p>}
        <span className="todo-date">{date}</span>
      </div>
      <div className="todo-actions">
        <button onClick={() => onEdit(todo)} className="btn btn-sm btn-edit" title="Edit">
          ✏️
        </button>
        <button onClick={() => onDelete(todo.id!)} className="btn btn-sm btn-delete" title="Delete">
          🗑️
        </button>
      </div>
    </div>
  )
}
