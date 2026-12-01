<template>
  <a-row :gutter="[16, 16]">
    <a-col :xs="24" :sm="12" :lg="6"><a-card class="stat-card"><a-statistic title="Total tasks" :value="store.totalTasks" /></a-card></a-col>
    <a-col :xs="24" :sm="12" :lg="6"><a-card class="stat-card"><a-statistic title="Active tasks" :value="store.activeTasks" /></a-card></a-col>
    <a-col :xs="24" :sm="12" :lg="6"><a-card class="stat-card"><a-statistic title="Completed" :value="store.completedTasks" /></a-card></a-col>
    <a-col :xs="24" :sm="12" :lg="6"><a-card class="stat-card"><a-statistic title="Completion rate" :value="store.completionRate" suffix="%" /></a-card></a-col>
  </a-row>
</template>
<script setup>
import { useTaskStore } from '../stores/taskStore'
const store = useTaskStore()
</script>
