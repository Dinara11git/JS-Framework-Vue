<template>
  <a-table :columns="columns" :data-source="tasks" :pagination="{ pageSize: 6, showSizeChanger: false }"
    row-key="id" size="middle" :scroll="{ x: 700 }">
    <template #bodyCell="{ column, record }">
      <template v-if="column.key === 'priority'"><a-tag :color="priorityColor(record.priority)">{{ record.priority }}</a-tag></template>
      <template v-else-if="column.key === 'status'">
        <a-select :value="record.status" size="small" style="min-width: 125px"
          @change="value => emit('status-change', record.id, value)">
          <a-select-option value="Todo">Todo</a-select-option><a-select-option value="In progress">In progress</a-select-option><a-select-option value="Done">Done</a-select-option>
        </a-select>
      </template>
      <template v-else-if="column.key === 'dueDate'">{{ record.dueDate || '—' }}</template>
      <template v-else-if="column.key === 'actions'">
        <a-space>
          <a-button size="small" @click="emit('edit', record)">Edit</a-button>
          <a-popconfirm title="Delete this task?" ok-text="Delete" cancel-text="Cancel" @confirm="emit('delete', record.id)">
            <a-button size="small" danger>Delete</a-button>
          </a-popconfirm>
        </a-space>
      </template>
    </template>
    <template #emptyText><a-empty description="No tasks found" /></template>
  </a-table>
</template>
<script setup>
defineProps({ tasks: { type: Array, default: () => [] } })
const emit = defineEmits(['edit', 'delete', 'status-change'])
const columns = [
  { title: 'Task', dataIndex: 'title', key: 'title', width: 220 },
  { title: 'Priority', dataIndex: 'priority', key: 'priority', width: 100 },
  { title: 'Status', dataIndex: 'status', key: 'status', width: 150 },
  { title: 'Due date', dataIndex: 'dueDate', key: 'dueDate', width: 120 },
  { title: 'Actions', key: 'actions', width: 150 }
]
function priorityColor(priority) { return { High: 'red', Medium: 'orange', Low: 'green' }[priority] || 'default' }
</script>
