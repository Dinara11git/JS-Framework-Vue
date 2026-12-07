
<script setup>
import { useFavoritesStore } from '../store/favorites'

defineProps({
  book: {
    type: Object,
    required: true
  }
})

const favoritesStore = useFavoritesStore()
</script>

<template>
  <router-link :to="`/books/${book.id}`" class="book-link">
    <a-card hoverable>
      <template #cover>
        <img
          :src="book.cover"
          :alt="book.title"
          style="height: 250px; object-fit: cover"
        />
      </template>

      <a-card-meta
        :title="book.title"
        :description="book.author"
      />

      <a-button
        block
        style="margin-top: 15px"
        @click.prevent="favoritesStore.toggleFavorite(book)"
      >
        {{ favoritesStore.isFavorite(book.id)
          ? '♥ Remove from Favorites'
          : '♡ Add to Favorites' }}
      </a-button>
    </a-card>
  </router-link>
</template>

<style scoped>
.book-link {
  text-decoration: none;
  color: inherit;
}
</style>
