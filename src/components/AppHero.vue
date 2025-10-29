<script setup lang="ts">
import { computed } from 'vue'
import { assetsUrl } from '@/services/api'

type Media = {
    data?: { attributes?: { url?: string; alternativeText?: string } } | null
}

type HeroItem = {
    id: number
    attributes: {
        title: string
        subtitle?: string
        eyebrow?: string
        ctaText?: string
        ctaUrl?: string
        align?: 'left' | 'center' | 'right'
        bgColor?: string
        image?: Media
    }
}

const props = defineProps<{ item: HeroItem }>()
const alignClass = computed(() => {
    const a = props.item.attributes.align ?? 'left'
    return ({
        left: 'items-start text-left',
        center: 'items-center text-center',
        right: 'items-end text-right',
    } as const)[a]
})
const bgClass = computed(() => props.item.attributes.bgColor || 'bg-gray-900')
const imageUrl = computed(() => assetsUrl(props.item.attributes.image?.data?.attributes?.url))
const imageAlt = computed(() => props.item.attributes.image?.data?.attributes?.alternativeText || '')
</script>

<template>
    <section :class="['relative w-full overflow-hidden h-[600px]', bgClass]">
        <img v-if="imageUrl" :src="imageUrl" :alt="imageAlt" class="absolute inset-0 w-full h-full object-cover"
            loading="lazy" />
        <div class="absolute inset-0 bg-black/40"></div>

        <div
            :class="['relative z-10 flex flex-col gap-4 justify-center min-h-[70vh] px-6 md:px-16 text-white', alignClass]">
            <p v-if="item.attributes.eyebrow" class="text-sm uppercase tracking-widest opacity-80">
                {{ item.attributes.eyebrow }}
            </p>
            <h1 class="text-3xl md:text-5xl font-bold leading-tight">
                {{ item.attributes.title }}
            </h1>
            <p v-if="item.attributes.subtitle" class="text-base md:text-lg opacity-90 max-w-2xl">
                {{ item.attributes.subtitle }}
            </p>
            <div v-if="item.attributes.ctaText && item.attributes.ctaUrl" class="mt-4">
                <a :href="item.attributes.ctaUrl"
                    class="inline-block rounded-2xl px-6 py-3 bg-white text-gray-900 font-semibold hover:opacity-90 transition">
                    {{ item.attributes.ctaText }}
                </a>
            </div>
        </div>
    </section>

</template>