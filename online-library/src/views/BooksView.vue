
<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { storeToRefs } from 'pinia'

import { useBooksStore } from '../store/books'
import { useSearch } from '../composables/useSearch'
import { useApi } from '../composables/useApi'
import api from '../actions/api'

import SearchBar from '../components/SearchBar.vue'
import BookCard from '../components/BookCard.vue'

const booksStore = useBooksStore()
const { books } = storeToRefs(booksStore)

const {
  data: apiBooks,
  loading,
  error,
  fetchData
} = useApi()

const searchText = ref('')
const selectedCategory = ref()

const { filteredItems } = useSearch(books, searchText)

// Remove spaces at the beginning of the search text
watch(searchText, (newValue) => {
  const trimmedValue = newValue.trimStart()

  if (newValue !== trimmedValue) {
    searchText.value = trimmedValue
  }
})

// Get all book categories
const categories = computed(() => {
  return [...new Set(books.value.map(book => book.category))]
})

// Filter books by category
const filteredBooks = computed(() => {
  if (!selectedCategory.value) {
    return filteredItems.value
  }

  return filteredItems.value.filter(
    book => book.category === selectedCategory.value
  )
})

// Load books using useApi
async function loadBooks() {
  try {
    await fetchData(() => api.get('/books'))
    books.value = apiBooks.value
  } catch (err) {
    console.error('Failed to load books:', err)
  }
}

onMounted(() => {
  loadBooks()
})
</script>

<template>
  <div class="books-page">
    <h1>Online Library</h1>
    <p>Discover your next favorite book.</p>

    <!-- Search -->
    <SearchBar v-model="searchText" />

    <!-- Category filter -->
    <a-select
      v-model:value="selectedCategory"
      placeholder="Filter by category"
      allow-clear
      style="width: 250px; margin: 20px 0"
    >
      <a-select-option
        v-for="category in categories"
        :key="category"
        :value="category"
      >
        {{ category }}
      </a-select-option>
    </a-select>

    <!-- Loading -->
    <a-spin v-if="loading" />

    <!-- Error -->
    <a-alert
      v-else-if="error"
      :message="error"
      type="error"
      show-icon
    />

    <!-- Book catalog -->
    <a-row v-else :gutter="[16, 16]">
      <a-col
        v-for="book in filteredBooks"
        :key="book.id"
        :xs="24"
        :sm="12"
        :md="8"
        :lg="6"
      >
        <BookCard :book="book" />
      </a-col>
    </a-row>

    <!-- Empty result -->
    <a-empty
      v-if="!loading && !error && filteredBooks.length === 0"
      description="No books found"
    />
  </div>
</template>

<style scoped>
.books-page {
  padding: 30px;
}

.books-page h1 {
  margin-bottom: 8px;
}
</style>
