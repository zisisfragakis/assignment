<template>
  <div class="w-full max-w-2xl mx-auto mb-8">
    <div class="relative">
      <input
        v-model="searchQuery"
        type="text"
        placeholder="🔍 Search products by name..."
        class="w-full px-4 sm:px-6 py-2 sm:py-3 text-sm sm:text-base border-2 border-orange-200 rounded-lg focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-300 transition-all"
      />
      <span v-if="searchQuery" class="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 text-sm">
        {{ resultCount }} result<span v-if="resultCount !== 1">s</span>
      </span>
    </div>
    
     <div v-if="searchQuery && filteredResults.length > 0" class="mt-3 p-3 bg-orange-50 rounded-lg border border-orange-100">
      <p class="text-xs sm:text-sm text-gray-600">
        Showing <span class="font-semibold text-orange-600">{{ filteredResults.length }}</span> of <span class="font-semibold">{{ totalCount }}</span> products
      </p>
    </div>
    
    <div v-else-if="searchQuery && filteredResults.length === 0" class="mt-3 p-3 bg-red-50 rounded-lg border border-red-100">
      <p class="text-xs sm:text-sm text-red-600">
        No products found matching "<span class="font-semibold">{{ searchQuery }}</span>"
      </p>
    </div>
    
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import type { Product } from '@/interfaces/ProductType'

interface Props {
  products: Product[]
}

const props = defineProps<Props>()

const emit = defineEmits<{
  'search': [query: string, results: Product[]]
}>()

const searchQuery = ref('')
const initialProducts = ref<Product[]>([])

// Κρατάμε τα αρχικά paginatedProducts που πήραμε
watch(() => props.products, (newProducts) => {
  if (newProducts.length > 0) {
    initialProducts.value = [...newProducts]
  }
}, { immediate: true })

const filteredResults = computed(() => {
  if (!searchQuery.value.trim()) {
    return initialProducts.value
  }

  const query = searchQuery.value.toLowerCase().trim()
  return initialProducts.value.filter(product =>
    product.name.toLowerCase().includes(query)
  )
})

const resultCount = computed(() => filteredResults.value.length)
const totalCount = computed(() => initialProducts.value.length)

// Debounce search with 300ms delay
let debounceTimer: ReturnType<typeof setTimeout> | null = null

watch(searchQuery, (newQuery) => {
  if (debounceTimer) {
    clearTimeout(debounceTimer)
  }

  debounceTimer = setTimeout(() => {
    emit('search', newQuery, filteredResults.value)
  }, 300)
})
</script>
