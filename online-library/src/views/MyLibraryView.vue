
<script setup>
import { useFavoritesStore } from '../store/favorites'
import { useReadingStore } from '../store/reading'
import { useBooksStore } from '../store/books'
import { storeToRefs } from 'pinia'
import { onMounted } from 'vue'
import BookCard from '../components/BookCard.vue'

const favoritesStore = useFavoritesStore()
const readingStore = useReadingStore()
const booksStore = useBooksStore()

const { books, loading, error } = storeToRefs(booksStore)

onMounted(() => {
  if (books.value.length === 0) {
    booksStore.fetchBooks()
  }
})
</script>

<template>
  <div class="library-page">
    <h1>My Library</h1>
    <p>Your favorite books and reading progress</p>

    <a-spin v-if="loading" />

    <a-alert
      v-else-if="error"
      :message="error"
      type="error"
      show-icon
    />

    <template v-else>
      <h2>Favorite Books</h2>

      <a-row
        v-if="favoritesStore.favorites.length"
        :gutter="[16, 16]"
      >
        <a-col
          v-for="book in favoritesStore.favorites"
          :key="book.id"
          :xs="24"
          :sm="12"
          :md="8"
          :lg="6"
        >
          <BookCard :book="book" />
        </a-col>
      </a-row>

      <a-empty
        v-else
        description="You haven't added any favorite books yet"
      />

      <h2 class="status-title">Reading Status</h2>

      <a-list
        bordered
        :data-source="books.filter(book => readingStore.readingList[book.id])"
      >
        <template #renderItem="{ item }">
          <a-list-item>
            <span>{{ item.title }} — {{ item.author }}</span>

            <a-tag color="blue">
              {{ readingStore.getStatus(item.id) }}
            </a-tag>
          </a-list-item>
        </template>
      </a-list>

      <a-empty
        v-if="!books.some(book => readingStore.readingList[book.id])"
        description="You haven't selected any reading statuses yet"
      />
    </template>
  </div>
</template>

<style scoped>
.library-page {
  padding: 30px;
}

.status-title {
  margin-top: 35px;
  margin-bottom: 15px;
}
</style>
