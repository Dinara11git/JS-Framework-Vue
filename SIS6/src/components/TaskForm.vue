<template>
  <a-modal :open="open" :title="editingTask ? 'Edit task' : 'Create task'" ok-text="Save" cancel-text="Cancel"
    @ok="submit" @cancel="emit('cancel')" destroy-on-close>
    <a-form ref="formRef" :model="form" :rules="rules" layout="vertical">
      <a-form-item label="Task title" name="title"><a-input v-model:value="form.title" placeholder="e.g. Finish project" /></a-form-item>
      <a-form-item label="Description" name="description"><a-textarea v-model:value="form.description" :rows="3" placeholder="Add details..." /></a-form-item>
      <a-row :gutter="12">
        <a-col :span="12"><a-form-item label="Priority" name="priority">
          <a-select v-model:value="form.priority">
            <a-select-option value="Low">Low</a-select-option><a-select-option value="Medium">Medium</a-select-option><a-select-option value="High">High</a-select-option>
          </a-select>
        </a-form-item></a-col>
        <a-col :span="12"><a-form-item label="Status" name="status">
          <a-select v-model:value="form.status">
            <a-select-option value="Todo">Todo</a-select-option><a-select-option value="In progress">In progress</a-select-option><a-select-option value="Done">Done</a-select-option>
          </a-select>
        </a-form-item></a-col>
      </a-row>
      <a-form-item label="Due date" name="dueDate"><a-input v-model:value="form.dueDate" type="date" /></a-form-item>
    </a-form>
  </a-modal>
</template>
<script setup>
import { watch } from 'vue'
import { useTaskForm } from '../composables/useTaskForm'

const props = defineProps({
  open: { type: Boolean, default: false },
  editingTask: { type: Object, default: null }
})
const emit = defineEmits(['save', 'cancel'])
const { formRef, form, rules, resetForm, fillForm } = useTaskForm()

watch(() => props.open, isOpen => {
  if (isOpen) {
    if (props.editingTask) fillForm(props.editingTask)
    else resetForm()
  }
})

async function submit() {
  try {
    await formRef.value.validate()
    emit('save', { ...form })
  } catch {
    // Ant Design Vue displays validation messages next to invalid fields.
  }
}
</script>
