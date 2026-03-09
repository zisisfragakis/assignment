<template>
  <div class="min-h-full bg-linear-to-b from-gray-50 to-gray-100">
    <!-- Sticky Header Section -->
    

    <!-- Main Content -->
    <div class="container mx-auto px-4 py-8">
      <!-- Search Section -->
      <FeatureProductsSearchSection 
        :totalCount="totalCount"
        :paginatedProducts="paginatedProducts"
        @search="handleSearch"
      />

      <!-- Sort Section -->
      <FeatureMySort 
        v-model="sortBy"
        @update:modelValue="handleSort"
      />

      <!-- Empty State / Loading -->
      <FeatureProductsEmptyState 
        v-if="loading || paginatedProducts.length === 0"
        :isLoading="loading"
        :productCount="paginatedProducts.length"
      />

      <!-- Products Grid & Pagination -->
      <FeatureProductsGridSection 
        v-else
        :paginatedProducts="paginatedProducts"
        :currentPage="currentPage"
        :totalPages="totalPages"
        :itemsPerPage="itemsPerPage"
        @change-page="handlePageChange"
        @change-items-per-page="handleItemsPerPageChange"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Product } from '../interfaces/ProductType'
import type { ApiProductsResponse } from '../interfaces/ApiResponse'

const { fetchProducts } = useProducts()

const paginatedProducts = ref<Product[]>([])
const originalPaginatedProducts = ref<Product[]>([])
const currentPage = ref(1)
const itemsPerPage = ref(10)
const totalPages = ref(1)
const totalCount = ref(0)
const loading = ref(true)
const sortBy = ref('')

const loadProducts = async () => {
  loading.value = true
  try {
    const response = await fetchProducts({
      page: currentPage.value,
      limit: itemsPerPage.value,
      sort: sortBy.value || undefined
    }) as ApiProductsResponse

    if (response.items) {
      paginatedProducts.value = response.items
      originalPaginatedProducts.value = response.items
      totalPages.value = response.pagination.totalPages
      totalCount.value = response.pagination.totalCount
    }
  } catch (error) {
    console.error('Failed to load products:', error)
  } finally {
    loading.value = false
  }
}

const handlePageChange = (page: number) => {
  currentPage.value = page
  loadProducts()
}

const handleItemsPerPageChange = (items: number) => {
  itemsPerPage.value = items
  currentPage.value = 1
  loadProducts()
}

const handleSort = (value: string) => {
  sortBy.value = value
  currentPage.value = 1
  loadProducts()
}

const handleSearch = (query: string, results: Product[]) => {
  if (!query.trim()) {
    paginatedProducts.value = originalPaginatedProducts.value
  } else {
    paginatedProducts.value = results
    currentPage.value = 1
  }
}

onMounted(() => {
  loadProducts()
})
</script>

<style>
  @import "tailwindcss";
</style>
