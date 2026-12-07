import { ref, computed } from 'vue'

export function useSearch(items, searchText) {
  const filteredItems = computed(() => {
    const query = searchText.value.toLowerCase()

    return items.value.filter(item =>
      item.title.toLowerCase().includes(query) ||
      item.author.toLowerCase().includes(query)
    )
  })

  return {
    filteredItems
  }
}