
import { ref, computed } from 'vue'

export function useSearch(items, searchField = 'name') {
  const searchQuery = ref('')

  const filteredItems = computed(() => {
    const query = searchQuery.value.toLowerCase().trim()

    if (!query) {
      return items.value
    }

    return items.value.filter(item =>
      String(item[searchField]).toLowerCase().includes(query)
    )
  })

  return {
    searchQuery,
    filteredItems
  }
}
