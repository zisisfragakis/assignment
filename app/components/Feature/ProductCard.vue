<template>
  <div class="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-200">
    <div class="aspect-square bg-linear-to-br from-gray-200 to-gray-300 flex items-center justify-center">
      <div class="text-4xl">{{ icon }}</div>
    </div>
    <div class="p-4">
      <h3 class="text-lg font-bold mb-2">{{ product.name }}</h3>
      <p class="text-gray-600 text-sm mb-4">{{ product.description }}</p>
      <div class="flex justify-between items-center mb-4">
        <span class="text-2xl font-bold text-cyan-600">${{ product.price }}</span>
        <span v-if="product.stock > 0" class="text-sm text-green-600 font-semibold">In Stock</span>
        <span v-else class="text-sm text-red-600 font-semibold">Out of Stock</span>
      </div>
      <UiButton
        :disabled="product.stock === 0"
        @click="addToCart"
        class="w-full"
      >
        {{ product.stock > 0 ? 'Add to Cart' : 'Unavailable' }}
      </UiButton>
    </div>
  </div>
</template>

<script setup lang="ts">
interface Product {
  id: number
  name: string
  description: string
  price: number
  stock: number
}

interface Props {
  product: Product
  icon?: string
}

withDefaults(defineProps<Props>(), {
  icon: '📦'
})

const emit = defineEmits<{
  'add-to-cart': [product: Product]
}>()

function addToCart() {
  emit('add-to-cart', props.product)
}

const props = defineProps<Props>()
</script>
