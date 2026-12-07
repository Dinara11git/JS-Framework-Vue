
<script setup>
import { computed } from 'vue'
import { useChatStore } from '../store/chat'
import { useSearch } from '../composables/useSearch'
import { useAuthStore } from '../store/auth'
import { useRouter } from 'vue-router'


const authStore = useAuthStore()
const router = useRouter()

function handleLogout() {
  authStore.logout()
  router.push('/login')
}

const chatStore = useChatStore()

const chats = computed(() => chatStore.chats)

const {
  searchQuery,
  filteredItems: filteredChats
} = useSearch(chats, 'name')

function openChat(chatId) {
  chatStore.selectChat(chatId)
}
</script>

<template>
  <div class="chat-list">
    <div class="chat-list-header">
  <h2>Chats</h2>
  <a-button danger size="small" @click="handleLogout">
    Logout
  </a-button>
</div>
    <a-input
      v-model:value="searchQuery"
      placeholder="Search chats..."
      allow-clear
    />

    <a-list
      :data-source="filteredChats"
      item-layout="horizontal"
    >
      <template #renderItem="{ item }">
        <a-list-item
          class="chat-item"
          :class="{ active: chatStore.selectedChatId === item.id }"
          @click="openChat(item.id)"
        >
          <a-list-item-meta
            :title="item.name"
            :description="item.lastMessage"
          >
            <template #avatar>
              <a-avatar :src="item.avatar" :size="45" />
            </template>
          </a-list-item-meta>

          <span class="chat-time">{{ item.time }}</span>
        </a-list-item>
      </template>
    </a-list>
  </div>
</template>

<style scoped>
.chat-list {
  width: 100%;
  padding: 16px;
.chat-list-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.chat-list-header h2 {
  margin: 0;
}
}

.chat-list h2 {
  margin-bottom: 20px;
}

.chat-item {
  cursor: pointer;
  padding: 12px 8px;
}

.chat-item:hover {
  background: #f5f5f5;
}

.chat-item.active {
  background: #e6f4ff;
}

.chat-time {
  color: #999;
  font-size: 12px;
}
</style>
