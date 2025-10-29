<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { getHeros, getContentAligns } from '@/services/api'
import Hero from '@/components/AppHero.vue'
import ContentAlign from './components/ContentAlign.vue'

const heros = ref<any[]>([])
const sections = ref<any[]>([])
const loading = ref(true)
const errorMsg = ref<string | null>(null)

onMounted(async () => {
  try {
    const [h, s] = await Promise.all([getHeros(), getContentAligns()])
    heros.value = h.data
    sections.value = s.data
  } catch (err: any) {
    errorMsg.value = err?.message || 'Error fetching data'
  } finally {
    loading.value = false
  }
})
</script>

<template>
  <main class="min-h-screen bg-gray-950 text-white">
    <div v-if="loading" class="p-8">Cargando…</div>
    <div v-else-if="errorMsg" class="p-8 text-red-400">Error: {{ errorMsg }}</div>
    <div v-else>
      <Hero v-for="hero in heros" :key="hero.id" :item="hero" />
      <ContentAlign v-for="item in sections" :key="item.id" :item="item" />
    </div>
  </main>
</template>
