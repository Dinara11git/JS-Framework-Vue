
<script setup>
import ChatList from '../components/ChatList.vue'
import ChatWindow from '../components/ChatWindow.vue'
</script>

<template>
  <div class="main-page">
    <aside class="sidebar">
      <ChatList />
    </aside>

    <main class="chat-area">
      <ChatWindow />
    </main>
  </div>
</template>

<style scoped>
.main-page {
  display: flex;
  height: 100vh;
  width: 100%;
  overflow: hidden;
}

.sidebar {
  width: 350px;
  min-width: 300px;
  border-right: 1px solid #e5e5e5;
  background: white;
  overflow-y: auto;
}

.chat-area {
  flex: 1;
  min-width: 0;
}
</style>
