<script setup>
import { ref, computed, onMounted } from 'vue'
import { useChatStore } from '../store/chat'

const chatStore = useChatStore()

const messageText = ref('')
const errorMessage = ref('')
const isSending = ref(false)

const selectedChat = computed(() => chatStore.selectedChat)
const messages = computed(() => chatStore.selectedMessages)

onMounted(async () => {
  try {
    await chatStore.loadMessages()
  } catch (error) {
    console.error('Loading messages error:', error)
    errorMessage.value = 'Не удалось загрузить сообщения'
  }
})

function formatTime(date) {
  if (!date) return ''

  return new Date(date).toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit'
  })
}

async function sendMessage() {
  if (!messageText.value.trim()) return

  errorMessage.value = ''
  isSending.value = true

  try {
    await chatStore.sendMessage(messageText.value)
    messageText.value = ''
  } catch (error) {
    console.error('Sending message error:', error)
    errorMessage.value = 'Не удалось отправить сообщение'
  } finally {
    isSending.value = false
  }
}
</script>

<template>
  <div class="chat-window">
    <template v-if="selectedChat">
      <header class="chat-header">
        <a-avatar :size="42" :src="selectedChat.avatar" />
        <div>
          <h3>{{ selectedChat.name }}</h3>
          <span>online</span>
        </div>
      </header>

      <div class="messages">
        <a-spin v-if="chatStore.isLoading" />

        <template v-else>
          <div
            v-for="message in messages"
            :key="message.id"
            class="message-row"
            :class="{
              'my-message-row':
                String(message.senderId) === String(chatStore.currentUserId)
            }"
          >
            <div
              class="message"
              :class="{
                'my-message':
                  String(message.senderId) === String(chatStore.currentUserId)
              }"
            >
              <p>{{ message.text }}</p>
              <span>{{ formatTime(message.createdAt) }}</span>
            </div>
          </div>
        </template>
      </div>

      <a-alert
        v-if="errorMessage"
        :message="errorMessage"
        type="error"
        show-icon
      />

      <div class="message-input">
        <a-input
          v-model:value="messageText"
          placeholder="Write a message..."
          @press-enter="sendMessage"
        />
        <a-button
          type="primary"
          :loading="isSending"
          @click="sendMessage"
        >
          Send
        </a-button>
      </div>
    </template>

    <div v-else class="empty-chat">
      Select a chat to start messaging
    </div>
  </div>
</template>

<style scoped>
.chat-window {
  height: 100%;
  display: flex;
  flex-direction: column;
  background: #f5f7fa;
}

.chat-header {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 16px;
  background: white;
  border-bottom: 1px solid #eee;
}

.chat-header h3 {
  margin: 0;
}

.chat-header span {
  color: #52c41a;
  font-size: 12px;
}

.messages {
  flex: 1;
  padding: 20px;
  overflow-y: auto;
}

.message-row {
  display: flex;
  margin-bottom: 12px;
}

.my-message-row {
  justify-content: flex-end;
}

.message {
  max-width: 70%;
  padding: 10px 14px;
  background: white;
  border-radius: 12px;
}

.my-message {
  background: #d9f7be;
}

.message p {
  margin: 0 0 5px;
}

.message span {
  display: block;
  text-align: right;
  color: #888;
  font-size: 11px;
}

.message-input {
  display: flex;
  gap: 10px;
  padding: 16px;
  background: white;
}

.empty-chat {
  margin: auto;
  color: #888;
}
</style>