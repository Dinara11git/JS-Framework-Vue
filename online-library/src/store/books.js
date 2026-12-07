
import { defineStore } from 'pinia'
import { ref } from 'vue'
import api from '../actions/api'

export const useBooksStore = defineStore('books', () => {
  const books = ref([])
  const loading = ref(false)
  const error = ref(null)

  // Get all books
  async function fetchBooks() {
    loading.value = true
    error.value = null

    try {
      const response = await api.get('/books')
      books.value = response.data
    } catch (err) {
      error.value = 'Failed to load books'
    } finally {
      loading.value = false
    }
  }

  // Add a new book
  async function addBook(bookData) {
    loading.value = true
    error.value = null

    try {
      const response = await api.post('/books', bookData)
      books.value.push(response.data)
      return response.data
    } catch (err) {
      error.value = 'Failed to add book'
      throw err
    } finally {
      loading.value = false
    }
  }

  // Update an existing book
  async function updateBook(bookId, updatedData) {
    loading.value = true
    error.value = null

    try {
      const response = await api.put(`/books/${bookId}`, updatedData)

      const index = books.value.findIndex(
        book => book.id === bookId
      )

      if (index !== -1) {
        books.value[index] = response.data
      }

      return response.data
    } catch (err) {
      error.value = 'Failed to update book'
      throw err
    } finally {
      loading.value = false
    }
  }

  // Delete a book
  async function deleteBook(bookId) {
    loading.value = true
    error.value = null

    try {
      await api.delete(`/books/${bookId}`)

      books.value = books.value.filter(
        book => book.id !== bookId
      )
    } catch (err) {
      error.value = 'Failed to delete book'
      throw err
    } finally {
      loading.value = false
    }
  }

  return {
    books,
    loading,
    error,
    fetchBooks,
    addBook,
    updateBook,
    deleteBook
  }
})
