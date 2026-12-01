import { computed, ref } from 'vue'
import { useTaskStore } from '../stores/taskStore'

// Reusable task filtering logic shared by Vue components.
export function useTasks() {
  const taskStore = useTaskStore()
  const searchText = ref('')
  const statusFilter = ref('All')
  const priorityFilter = ref('All')

  const filteredTasks = computed(() => {
    const query = searchText.value.trim().toLowerCase()
    return taskStore.tasks.filter(task => {
      const matchesSearch = !query || task.title.toLowerCase().includes(query) || task.description.toLowerCase().includes(query)
      const matchesStatus = statusFilter.value === 'All' || task.status === statusFilter.value
      const matchesPriority = priorityFilter.value === 'All' || task.priority === priorityFilter.value
      return matchesSearch && matchesStatus && matchesPriority
    })
  })

  function clearFilters() {
    searchText.value = ''
    statusFilter.value = 'All'
    priorityFilter.value = 'All'
  }

  return { taskStore, searchText, statusFilter, priorityFilter, filteredTasks, clearFilters }
}
