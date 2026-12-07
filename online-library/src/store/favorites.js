import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useFavoritesStore = defineStore('favorites', () => {
  const favorites = ref(
    JSON.parse(localStorage.getItem('favorites')) || []
  )

  function toggleFavorite(book) {
    const index = favorites.value.findIndex(
      item => item.id === book.id
    )

    if (index === -1) {
      favorites.value.push(book)
    } else {
      favorites.value.splice(index, 1)
    }

    localStorage.setItem(
      'favorites',
      JSON.stringify(favorites.value)
    )
  }

  function isFavorite(bookId) {
    return favorites.value.some(
      book => book.id === bookId
    )
  }

  return {
    favorites,
    toggleFavorite,
    isFavorite
  }
})