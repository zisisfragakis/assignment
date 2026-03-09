<template>
  <div class="flex justify-center items-center min-h-96">
    <div class="text-center">
      <h2 class="text-2xl sm:text-3xl font-bold text-gray-800 dark:text-gray-100 mb-4">
        {{ heading }}
      </h2>
      <p class="text-gray-600 dark:text-gray-400">
        {{ message }}
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  isLoading: boolean
  productCount: number
}

const props = defineProps<Props>()

const heading = computed(() => {
  if (props.isLoading) return 'Loading products...'
  return props.productCount === 0 ? 'No Products Found' : ''
})

const message = computed(() => {
  if (props.isLoading) return '⏳ Please wait'
  if (props.productCount === 0) return '😕 Try adjusting your search or filters'
  return ''
})
</script>
