<script setup>
import { ref, onMounted } from 'vue'
import api from '../api/client'
import TransactionForm from '../components/TransactionForm.vue'
import { t } from '../i18n'
const rows=ref([]), show=ref(false), editing=ref(null), error=ref('')
const money=n=>new Intl.NumberFormat('ru-RU',{maximumFractionDigits:0}).format(n)+' ₸'
async function load(){try{rows.value=(await api.get('/transactions')).data}catch(e){error.value=e.response?.data?.detail||'Ошибка загрузки'}}
function edit(row){editing.value={...row};show.value=true}
async function save(payload){try{if(editing.value)await api.put('/transactions/'+editing.value.id,payload);else await api.post('/transactions',payload);show.value=false;editing.value=null;await load()}catch(e){error.value=e.response?.data?.detail||'Не удалось сохранить'}}
async function remove(id){if(!confirm('Удалить операцию?'))return;await api.delete('/transactions/'+id);load()}
onMounted(load)
</script>
<template>
  <div class="page-heading"><div><div class="eyebrow">NUVIA / MONEY FLOW</div><h1>{{ t('transactions') }}</h1><p>Записывай доходы и расходы, чтобы видеть реальную картину.</p></div><button class="btn btn-primary" @click="editing=null;show=true">＋ {{ t('addTransaction') }}</button></div>
  <p v-if="error" class="error">{{ error }}</p>
  <section v-if="show" class="panel form-panel"><div class="panel-heading"><h2>{{ editing?t('edit'):t('addTransaction') }}</h2><button class="icon-button" @click="show=false">×</button></div><TransactionForm :initial="editing" @save="save" @cancel="show=false" /></section>
  <section class="panel"><div class="panel-heading"><h2>{{ t('allTransactions') }}</h2><span class="muted">{{ rows.length }} записей</span></div>
    <div v-if="rows.length" class="table-wrap"><table><thead><tr><th>{{ t('date') }}</th><th>{{ t('category') }}</th><th>{{ t('description') }}</th><th>{{ t('amount') }}</th><th></th></tr></thead><tbody><tr v-for="r in rows" :key="r.id"><td>{{ r.date }}</td><td><span class="category-pill">{{ r.category }}</span></td><td>{{ r.description||'—' }}</td><td :class="r.type"><b>{{ r.type==='income'?'+':'−' }}{{ money(r.amount) }}</b></td><td class="row-actions"><button @click="edit(r)">{{ t('edit') }}</button><button @click="remove(r.id)">{{ t('delete') }}</button></td></tr></tbody></table></div><div v-else class="empty-state">{{ t('noData') }}</div>
  </section>
</template>
