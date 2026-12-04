<script setup>
import { ref, onMounted, reactive } from 'vue'
import api from '../api/client'
import { t } from '../i18n'
const rows=ref([]),show=ref(false),editing=ref(null),error=ref('')
const form=reactive({title:'',target_amount:'',saved_amount:'0',target_date:''})
const money=n=>new Intl.NumberFormat('ru-RU',{maximumFractionDigits:0}).format(n)+' ₸'
function reset(){Object.assign(form,{title:'',target_amount:'',saved_amount:'0',target_date:''});editing.value=null}
function edit(g){editing.value=g;Object.assign(form,{title:g.title,target_amount:g.target_amount,saved_amount:g.saved_amount,target_date:g.target_date||''});show.value=true}
async function load(){try{rows.value=(await api.get('/goals')).data}catch(e){error.value=e.response?.data?.detail||'Ошибка загрузки'}}
async function save(){try{const p={...form,target_amount:Number(form.target_amount),saved_amount:Number(form.saved_amount),target_date:form.target_date||null};if(editing.value)await api.put('/goals/'+editing.value.id,p);else await api.post('/goals',p);show.value=false;reset();load()}catch(e){error.value=e.response?.data?.detail||'Не удалось сохранить'}}
async function remove(id){if(!confirm('Удалить цель?'))return;await api.delete('/goals/'+id);load()}
function monthly(g){if(!g.target_date)return null;const months=Math.max(1,Math.ceil((new Date(g.target_date)-new Date())/(1000*60*60*24*30.4375)));return Math.max(0,(g.target_amount-g.saved_amount)/months)}
onMounted(load)
</script>
<template>
  <div class="page-heading"><div><div class="eyebrow">NUVIA / FUTURE PLANS</div><h1>{{ t('goals') }}</h1><p>Большая цель становится ближе, когда у неё есть план.</p></div><button class="btn btn-primary" @click="reset();show=true">＋ {{ t('addGoal') }}</button></div>
  <p v-if="error" class="error">{{ error }}</p>
  <section v-if="show" class="panel form-panel"><div class="panel-heading"><h2>{{ editing?t('edit'):t('addGoal') }}</h2><button class="icon-button" @click="show=false">×</button></div>
    <form class="form-grid" @submit.prevent="save">
      <label class="full-field">{{ t('title') }}<input v-model="form.title" required minlength="2" placeholder="Например, финансовая подушка"></label>
      <label>{{ t('target') }}<input v-model="form.target_amount" type="number" min="1" required></label>
      <label>{{ t('saved') }}<input v-model="form.saved_amount" type="number" min="0"></label>
      <label>{{ t('targetDate') }}<input v-model="form.target_date" type="date"></label>
      <div class="form-actions full-field"><button type="button" class="btn btn-ghost" @click="show=false">{{ t('cancel') }}</button><button class="btn btn-primary">{{ t('save') }}</button></div>
    </form>
  </section>
  <div v-if="rows.length" class="goals-grid">
    <article v-for="g in rows" :key="g.id" class="goal-card">
      <div class="goal-card-top"><span class="goal-badge">✦ FINANCIAL GOAL</span><button class="icon-button" @click="edit(g)">···</button></div>
      <h2>{{ g.title }}</h2><div class="goal-amount">{{ money(g.saved_amount) }} <span>/ {{ money(g.target_amount) }}</span></div>
      <div class="progress-track large"><span :style="{width:Math.min(100,g.saved_amount/g.target_amount*100)+'%'}"></span></div>
      <div class="goal-card-meta"><b>{{ Math.min(100,Math.round(g.saved_amount/g.target_amount*100)) }}% {{ 'выполнено' }}</b><span v-if="g.target_date">{{ g.target_date }}</span></div>
      <div v-if="monthly(g)!==null" class="monthly-plan"><small>{{ t('monthly') }}</small><strong>{{ money(monthly(g)) }}</strong><small>{{ t('goalHint') }}</small></div>
      <div class="goal-card-actions"><button class="text-button" @click="edit(g)">{{ t('edit') }}</button><button class="text-button danger-text" @click="remove(g.id)">{{ t('delete') }}</button></div>
    </article>
  </div><div v-else class="panel empty-state">{{ t('noGoals') }}</div>
</template>
