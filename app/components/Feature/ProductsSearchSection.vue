<template>
  <div class="sticky top-0 z-10 bg-white border-b-2 border-orange-200 shadow-md mb-8">
    <div class="container mx-auto px-4 py-4">
      <h1 class="text-3xl sm:text-4xl font-bold text-transparent bg-linear-to-r from-orange-500 to-red-500 bg-clip-text">Products</h1>
      <p class="text-xs sm:text-sm text-gray-600 mt-1">{{ totalCount }} products available</p>
    </div>
  </div>

  <FeatureMySearch 
    :products="paginatedProducts"
    @search="(query, results) => $emit('search', query, results)"
  />
</template>

<script setup lang="ts">
import type { Product } from '../../interfaces/ProductType'

interface Props {
  totalCount: number
  paginatedProducts: Product[]
}

defineProps<Props>()
defineEmits<{
  'search': [query: string, results: Product[]]
}>()
</script>
