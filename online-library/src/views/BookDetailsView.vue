
<script setup>
import { computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { storeToRefs } from 'pinia'
import { useBooksStore } from '../store/books'
import { useReadingStore } from '../store/reading'

const route = useRoute()
const booksStore = useBooksStore()
const readingStore = useReadingStore()

const { books, loading, error } = storeToRefs(booksStore)

const book = computed(() => {
  return books.value.find(item => item.id == route.params.id)
})

onMounted(() => {
  if (books.value.length === 0) {
    booksStore.fetchBooks()
  }
})
</script>

<template>
  <div class="details-page">
    <a-spin v-if="loading" />

    <a-alert
      v-else-if="error"
      :message="error"
      type="error"
      show-icon
    />

    <div v-else-if="book" class="book-details">
      <img :src="book.cover" :alt="book.title" />

      <div>
        <h1>{{ book.title }}</h1>
        <h3>Author: {{ book.author }}</h3>
        <p>Category: {{ book.category }}</p>
        <p>{{ book.description }}</p>

        <h3>Reading Status</h3>

        <a-select
          :value="readingStore.getStatus(book.id)"
          style="width: 220px; margin-bottom: 20px"
          @change="readingStore.updateStatus(book.id, $event)"
        >
          <a-select-option value="Want to Read">
            Want to Read
          </a-select-option>

          <a-select-option value="Currently Reading">
            Currently Reading
          </a-select-option>

          <a-select-option value="Finished">
            Finished
          </a-select-option>
        </a-select>

        <br />

        <router-link to="/books">
          <a-button type="primary">Back to Books</a-button>
        </router-link>
      </div>
    </div>

    <a-empty v-else description="Book not found" />
  </div>
</template>

<style scoped>
.details-page {
  padding: 40px;
}

.book-details {
  display: flex;
  gap: 30px;
  align-items: flex-start;
}

.book-details img {
  width: 220px;
  border-radius: 8px;
}

.book-details h1 {
  margin-bottom: 15px;
}
</style>
