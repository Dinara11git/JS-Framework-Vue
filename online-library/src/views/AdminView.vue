
<script setup>
import { ref, onMounted } from 'vue'
import { storeToRefs } from 'pinia'
import { useBooksStore } from '../store/books'

const booksStore = useBooksStore()
const { books, loading, error } = storeToRefs(booksStore)

const showForm = ref(false)
const editingBookId = ref(null)

const newBook = ref({
  title: '',
  author: '',
  category: '',
  description: '',
  cover: ''
})

const editBookForm = ref({
  title: '',
  author: '',
  category: '',
  description: '',
  cover: ''
})

// Add a new book
async function addBook() {
  try {
    await booksStore.addBook({
      ...newBook.value,
      cover: newBook.value.cover || 'https://placehold.co/300x450?text=Book'
    })

    newBook.value = {
      title: '',
      author: '',
      category: '',
      description: '',
      cover: ''
    }

    showForm.value = false
  } catch (err) {
    console.error('Failed to add book:', err)
  }
}

// Open the edit form
function startEdit(book) {
  editingBookId.value = book.id

  editBookForm.value = {
    title: book.title,
    author: book.author,
    category: book.category,
    description: book.description || '',
    cover: book.cover || ''
  }
}

// Save book changes
async function saveEdit() {
  try {
    await booksStore.updateBook(editingBookId.value, {
      ...editBookForm.value,
      cover: editBookForm.value.cover || 'https://placehold.co/300x450?text=Book'
    })

    editingBookId.value = null
  } catch (err) {
    console.error('Failed to update book:', err)
  }
}

// Cancel editing
function cancelEdit() {
  editingBookId.value = null
}

// Delete a book
async function deleteBook(bookId) {
  try {
    await booksStore.deleteBook(bookId)
  } catch (err) {
    console.error('Failed to delete book:', err)
  }
}

// Load books when the page opens
onMounted(() => {
  booksStore.fetchBooks()
})
</script>

<template>
  <div class="admin-page">
    <h1>Admin Panel</h1>
    <p>Manage the library catalog.</p>

    <a-button type="primary" @click="showForm = !showForm">
      {{ showForm ? 'Close Form' : 'Add New Book' }}
    </a-button>

    <!-- Add Book Form -->
    <a-card
      v-if="showForm"
      title="New Book"
      style="margin-top: 20px"
    >
      <a-form :model="newBook" layout="vertical" @finish="addBook">
        <a-form-item
          label="Title"
          name="title"
          :rules="[{ required: true, whitespace: true, message: 'Please enter the book title' }]"
        >
          <a-input v-model:value="newBook.title" />
        </a-form-item>

        <a-form-item
          label="Author"
          name="author"
          :rules="[{ required: true, whitespace: true, message: 'Please enter the author' }]"
        >
          <a-input v-model:value="newBook.author" />
        </a-form-item>

        <a-form-item
          label="Category"
          name="category"
          :rules="[{ required: true, whitespace: true, message: 'Please enter the category' }]"
        >
          <a-input v-model:value="newBook.category" />
        </a-form-item>

        <a-form-item label="Description" name="description">
          <a-textarea v-model:value="newBook.description" :rows="3" />
        </a-form-item>

        <a-form-item label="Cover URL" name="cover">
          <a-input v-model:value="newBook.cover" />
        </a-form-item>

        <a-button type="primary" html-type="submit" :loading="loading">
          Save Book
        </a-button>
      </a-form>
    </a-card>

    <!-- Edit Book Form -->
    <a-card
      v-if="editingBookId !== null"
      title="Edit Book"
      style="margin-top: 20px"
    >
      <a-form :model="editBookForm" layout="vertical" @finish="saveEdit">
        <a-form-item
          label="Title"
          name="title"
          :rules="[{ required: true, whitespace: true, message: 'Please enter the book title' }]"
        >
          <a-input v-model:value="editBookForm.title" />
        </a-form-item>

        <a-form-item
          label="Author"
          name="author"
          :rules="[{ required: true, whitespace: true, message: 'Please enter the author' }]"
        >
          <a-input v-model:value="editBookForm.author" />
        </a-form-item>

        <a-form-item
          label="Category"
          name="category"
          :rules="[{ required: true, whitespace: true, message: 'Please enter the category' }]"
        >
          <a-input v-model:value="editBookForm.category" />
        </a-form-item>

        <a-form-item label="Description" name="description">
          <a-textarea v-model:value="editBookForm.description" :rows="3" />
        </a-form-item>

        <a-form-item label="Cover URL" name="cover">
          <a-input v-model:value="editBookForm.cover" />
        </a-form-item>

        <a-button type="primary" html-type="submit" :loading="loading">
          Save Changes
        </a-button>

        <a-button style="margin-left: 10px" @click="cancelEdit">
          Cancel
        </a-button>
      </a-form>
    </a-card>

    <!-- Loading -->
    <a-spin v-if="loading" style="display: block; margin-top: 20px" />

    <!-- Error -->
    <a-alert
      v-else-if="error"
      :message="error"
      type="error"
      show-icon
      style="margin-top: 20px"
    />

    <!-- Books Table -->
    <a-table
      v-else
      :data-source="books"
      :columns="[
        { title: 'Title', dataIndex: 'title', key: 'title' },
        { title: 'Author', dataIndex: 'author', key: 'author' },
        { title: 'Category', dataIndex: 'category', key: 'category' },
        { title: 'Actions', key: 'actions' }
      ]"
      :row-key="record => record.id"
      style="margin-top: 25px"
    >
      <template #bodyCell="{ column, record }">
        <template v-if="column.key === 'actions'">
          <a-space>
            <a-button @click="startEdit(record)">
              Edit
            </a-button>

            <a-button danger @click="deleteBook(record.id)">
              Delete
            </a-button>
          </a-space>
        </template>
      </template>
    </a-table>
  </div>
</template>

<style scoped>
.admin-page {
  padding: 30px;
}

.admin-page h1 {
  margin-bottom: 8px;
}
</style>
