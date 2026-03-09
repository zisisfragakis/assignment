<template>
  <div class="container mx-auto px-4 mb-12">
   
    <div class="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-4 gap-6 mb-12">
      <FeatureProductCard
        v-for="product in paginatedProducts"
        :key="product.id"
        :product="product"
      />
    </div>

    
    <FeatureMyPagination 
      :currentPage="currentPage" 
      :totalPages="totalPages"
      :itemsPerPage="itemsPerPage"
      @change-page="$emit('change-page', $event)"
      @change-items-per-page="$emit('change-items-per-page', $event)"
    />

    

   
    <div class="flex justify-center mt-8 sm:mt-12">
      <NuxtLink to="/cart" class="inline-block">
        <UiMyButton 
          color="primary"
          size="lg"
          :fullWidth="false"
          label="🛒 Go to Cart"
        />
      </NuxtLink>


      
    </div>
  </div>
</template>

<script setup lang="ts">
interface Props {
  paginatedProducts: any[]
  currentPage: number
  totalPages: number
  itemsPerPage: number
}

defineProps<Props>()  
  
defineEmits<{
  'change-page': [page: number]
  'change-items-per-page': [items: number]
}>()
</script>
