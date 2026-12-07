
import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useReadingStore = defineStore('reading', () => {
  const readingList = ref(
    JSON.parse(localStorage.getItem('readingList')) || {}
  )

  function updateStatus(bookId, status) {
    readingList.value[bookId] = status

    localStorage.setItem(
      'readingList',
      JSON.stringify(readingList.value)
    )
  }

  function getStatus(bookId) {
    return readingList.value[bookId] || 'Want to Read'
  }

  return {
    readingList,
    updateStatus,
    getStatus
  }
})
