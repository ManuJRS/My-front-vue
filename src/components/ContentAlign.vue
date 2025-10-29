<script setup lang="ts">
import { computed } from 'vue'
import { assetsUrl } from '@/services/api'
import { serializeToHtml } from '@/utils/strapiRich'

const props = defineProps<{
    item: {
        id: number
        attributes: {
            heading: string
            body?: any
            image?: any
            imagePosition?: 'left' | 'right'
            containerWidth?: 'boxed' | 'full'
        }
    }
}>()

const reverse = computed(() => (props.item.attributes.imagePosition ?? 'left') === 'right')
const maxW = computed(() => props.item.attributes.containerWidth === 'full' ? 'max-w-none' : 'max-w-7xl')
const imageUrl = computed(() => assetsUrl(props.item.attributes.image?.data?.attributes?.url))
const imageAlt = computed(() => props.item.attributes.image?.data?.attributes?.alternativeText || '')

const bodyHtml = computed(() => serializeToHtml(props.item.attributes.body))
</script>

<template>
    <section class="w-full py-16">
        <div :class="['mx-auto px-6', maxW]">
            <div :class="['grid grid-cols-1 md:grid-cols-2 gap-8 items-center',
                reverse ? 'md:[&>*:first-child]:order-2 md:[&>*:last-child]:order-1' : '']">
                <div>
                    <img v-if="imageUrl" :src="imageUrl" :alt="imageAlt"
                        class="w-full h-64 md:h-96 object-cover rounded-2xl" />
                    <div v-else class="w-full h-64 md:h-96 rounded-2xl bg-gray-200 grid place-content-center">
                        <span class="text-gray-500">No image</span>
                    </div>
                </div>

                <div class="flex flex-col gap-4">
                    <h2 class="text-2xl md:text-4xl font-bold">{{ item.attributes.heading }}</h2>
                    <div class="md:text-lg leading-relaxed prose prose-invert max-w-none"
                        v-html="item.attributes.body" />

                </div>
            </div>
        </div>
    </section>
</template>
