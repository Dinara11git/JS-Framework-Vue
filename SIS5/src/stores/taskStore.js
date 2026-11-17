import { defineStore } from 'pinia'

const initialTasks = [
  { id: 1, title: 'Prepare Vue lecture notes', description: 'Review the main topics and examples.', priority: 'High', status: 'In progress', dueDate: '2026-11-20' },
  { id: 2, title: 'Complete SIS 5 project', description: 'Implement Pinia store and reusable components.', priority: 'High', status: 'Todo', dueDate: '2026-11-22' },
  { id: 3, title: 'Read documentation', description: 'Review Vue 3 Composition API documentation.', priority: 'Medium', status: 'Done', dueDate: '2026-11-15' }
]

export const useTaskStore = defineStore('tasks', {
  state: () => ({ tasks: initialTasks, nextId: 4 }),
  getters: {
    totalTasks: (state) => state.tasks.length,
    completedTasks: (state) => state.tasks.filter(task => task.status === 'Done').length,
    activeTasks: (state) => state.tasks.filter(task => task.status !== 'Done').length,
    completionRate: (state) => state.tasks.length
      ? Math.round(state.tasks.filter(task => task.status === 'Done').length / state.tasks.length * 100)
      : 0
  },
  actions: {
    addTask(data) {
      this.tasks.unshift({
        id: this.nextId++, title: data.title.trim(), description: data.description?.trim() || '',
        priority: data.priority || 'Medium', status: data.status || 'Todo', dueDate: data.dueDate || ''
      })
    },
    updateTask(updated) {
      const index = this.tasks.findIndex(task => task.id === updated.id)
      if (index !== -1) this.tasks[index] = { ...updated }
    },
    deleteTask(id) { this.tasks = this.tasks.filter(task => task.id !== id) },
    changeStatus(id, status) {
      const task = this.tasks.find(item => item.id === id)
      if (task) task.status = status
    }
  },
  persist: true
})
