
import { defineStore } from 'pinia'
import { useAuthStore } from './auth'
import { getMessages, createMessage } from '../actions/messages'

export const useChatStore = defineStore('chat', {
  state: () => ({
    chats: [
      {
        id: '101',
        name: 'Alice Johnson',
        avatar: 'https://i.pravatar.cc/150?img=5',
        lastMessage: '',
        time: ''
      },
      {
        id: '102',
        name: 'Michael Smith',
        avatar: 'https://i.pravatar.cc/150?img=12',
        lastMessage: '',
        time: ''
      },
      {
        id: '103',
        name: 'Emma Wilson',
        avatar: 'https://i.pravatar.cc/150?img=9',
        lastMessage: '',
        time: ''
      }
    ],

    selectedChatId: '101',
    messages: [],
    currentUserId: null,
    isLoading: false
  }),

  getters: {
    selectedChat: (state) =>
      state.chats.find(chat => chat.id === state.selectedChatId),

    selectedMessages: (state) =>
      state.messages.filter(message =>
        (String(message.senderId) === String(state.currentUserId) &&
          String(message.receiverId) === String(state.selectedChatId)) ||
        (String(message.senderId) === String(state.selectedChatId) &&
          String(message.receiverId) === String(state.currentUserId))
      )
  },

  actions: {
    selectChat(chatId) {
      this.selectedChatId = String(chatId)
    },

    async loadMessages() {
      const authStore = useAuthStore()

      this.currentUserId = authStore.user?.id

      if (!this.currentUserId) {
        throw new Error('User is not authenticated')
      }

      this.isLoading = true

      try {
        this.messages = await getMessages()

this.chats.forEach(chat => {
  const chatMessages = this.messages.filter(message =>
    (String(message.senderId) === String(this.currentUserId) &&
      String(message.receiverId) === String(chat.id)) ||
    (String(message.senderId) === String(chat.id) &&
      String(message.receiverId) === String(this.currentUserId))
  )

  const latestMessage = chatMessages.sort(
    (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
  )[0]

  if (latestMessage) {
    chat.lastMessage = latestMessage.text
    chat.time = new Date(latestMessage.createdAt).toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit'
    })
  }
})
      } finally {
        this.isLoading = false
      }
    },

    async sendMessage(text) {
      const cleanText = text.trim()

      if (!cleanText || !this.currentUserId) return

      const newMessage = await createMessage({
        senderId: String(this.currentUserId),
        receiverId: String(this.selectedChatId),
        text: cleanText
      })

      this.messages.push(newMessage)

      const chat = this.chats.find(
        item => item.id === this.selectedChatId
      )

      if (chat) {
        chat.lastMessage = cleanText
        chat.time = new Date().toLocaleTimeString([], {
          hour: '2-digit',
          minute: '2-digit'
        })
      }
    }
  }
})
