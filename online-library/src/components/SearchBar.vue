<script setup>
defineProps({
  modelValue: {
    type: String,
    default: ''
  }
})

defineEmits(['update:modelValue'])
</script>

<template>
  <a-input
    :value="modelValue"
    placeholder="Search books by title or author..."
    size="large"
    allow-clear
    @update:value="$emit('update:modelValue', $event)"
  />
</template>