import axios from 'axios'

const BASE = import.meta.env.VITE_API_URL ?? '/api'

export interface Todo {
  id?: number
  title: string
  description?: string
  completed: boolean
  createdAt?: string
  updatedAt?: string
}

const api = axios.create({ baseURL: `${BASE}/todos` })

export const getTodos = () => api.get<Todo[]>('/').then(r => r.data)
export const getTodo = (id: number) => api.get<Todo>(`/${id}`).then(r => r.data)
export const createTodo = (todo: Omit<Todo, 'id'>) => api.post<Todo>('/', todo).then(r => r.data)
export const updateTodo = (id: number, todo: Todo) => api.put<Todo>(`/${id}`, todo).then(r => r.data)
export const deleteTodo = (id: number) => api.delete(`/${id}`)
