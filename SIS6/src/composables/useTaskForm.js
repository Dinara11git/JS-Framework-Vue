import { reactive, ref } from 'vue'

// Reusable form state and validation logic.
export function useTaskForm() {
  const formRef = ref()
  const form = reactive({ title: '', description: '', priority: 'Medium', status: 'Todo', dueDate: '' })
  const rules = {
    title: [
      { required: true, message: 'Please enter a task title', trigger: 'blur' },
      { min: 3, message: 'Title must contain at least 3 characters', trigger: 'blur' }
    ]
  }
  function resetForm() {
    Object.assign(form, { title: '', description: '', priority: 'Medium', status: 'Todo', dueDate: '' })
    formRef.value?.clearValidate()
  }
  function fillForm(task) { Object.assign(form, task) }
  return { formRef, form, rules, resetForm, fillForm }
}
