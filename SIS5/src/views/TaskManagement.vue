<template>
  <div class="dashboard">
    <div class="page-heading">
      <div><a-typography-title :level="2">My tasks</a-typography-title><a-typography-paragraph type="secondary">Organize your work and keep track of your progress.</a-typography-paragraph></div>
      <a-button type="primary" size="large" @click="openCreate">+ New task</a-button>
    </div>

    <TaskStats />

    <a-card class="tasks-card" :bordered="false">
      <div class="toolbar">
        <a-input v-model:value="searchText" allow-clear placeholder="Search tasks..." style="max-width: 260px" />
        <a-select v-model:value="statusFilter" style="width: 150px">
          <a-select-option value="All">All statuses</a-select-option><a-select-option value="Todo">Todo</a-select-option>
          <a-select-option value="In progress">In progress</a-select-option><a-select-option value="Done">Done</a-select-option>
        </a-select>
        <a-select v-model:value="priorityFilter" style="width: 150px">
          <a-select-option value="All">All priorities</a-select-option><a-select-option value="High">High</a-select-option>
          <a-select-option value="Medium">Medium</a-select-option><a-select-option value="Low">Low</a-select-option>
        </a-select>
        <a-button @click="clearFilters">Reset</a-button>
      </div>
      <TaskList :tasks="filteredTasks" @edit="openEdit" @delete="deleteTask" @status-change="changeStatus" />
    </a-card>

    <TaskForm :open="modalOpen" :editing-task="editingTask" @save="saveTask" @cancel="closeModal" />
  </div>
</template>
<script setup>
import { ref } from 'vue'
import { message } from 'ant-design-vue'
import TaskStats from '../components/TaskStats.vue'
import TaskList from '../components/TaskList.vue'
import TaskForm from '../components/TaskForm.vue'
import { useTasks } from '../composables/useTasks'

const { taskStore, searchText, statusFilter, priorityFilter, filteredTasks, clearFilters } = useTasks()
const modalOpen = ref(false)
const editingTask = ref(null)

function openCreate() { editingTask.value = null; modalOpen.value = true }
function openEdit(task) { editingTask.value = { ...task }; modalOpen.value = true }
function closeModal() { modalOpen.value = false; editingTask.value = null }

function saveTask(data) {
  if (editingTask.value) {
    taskStore.updateTask({ ...data, id: editingTask.value.id })
    message.success('Task updated')
  } else {
    taskStore.addTask(data)
    message.success('Task created')
  }
  closeModal()
}
function deleteTask(id) { taskStore.deleteTask(id); message.success('Task deleted') }
function changeStatus(id, status) { taskStore.changeStatus(id, status); message.success('Task status updated') }
</script>
