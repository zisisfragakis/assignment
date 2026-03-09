<template>
  <div
    class="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 hover:scale-105 border border-orange-100"
  >
    <div
      class="aspect-square bg-linear-to-br from-orange-200 to-pink-200 flex items-center justify-center"
    >
      <div class="text-3xl sm:text-4xl lg:text-5xl">{{ icon }}</div>
    </div>
    <div class="p-2 sm:p-4 lg:p-6">
      <h3
        class="text-sm sm:text-base lg:text-lg font-bold mb-1 sm:mb-2 text-gray-800 line-clamp-2"
      >
        {{ product.name }}
      </h3>
      <p class="text-gray-600 text-xs mb-2 sm:mb-3 line-clamp-2">
        {{ product.description }}
      </p>
      <p
        class="text-xs sm:text-sm text-orange-600 font-semibold mb-2 sm:mb-3 bg-orange-50 px-2 py-1 rounded inline-block"
      >
        {{ product.category }}
      </p>

      <div
        class="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-2 sm:mb-4 gap-1 sm:gap-2"
      >
        <span
          class="text-lg sm:text-xl lg:text-2xl font-bold text-orange-500"
          >{{ currencyFormat(product.price) }}</span
        >
        <span
          v-if="product.stock > 0"
          class="text-xs text-green-600 font-semibold bg-green-100 px-2 py-0.5 sm:py-1 rounded-full whitespace-nowrap self-start sm:self-auto"
          >In Stock</span
        >
        <span
          v-else
          class="text-xs text-red-600 font-semibold bg-red-100 px-2 py-0.5 sm:py-1 rounded-full whitespace-nowrap self-start sm:self-auto"
          >Out of Stock</span
        >
      </div>

      <Transition name="product-switch" mode="out-in">
        <UiMyButton
          v-if="!isInCart && product.stock > 0"
          key="add-btn"
          :disabled="false"
          label="Add to Cart"
          @click="handleAddClick"
        />

        <div
          v-else-if="isInCart && product.stock > 0"
          key="qty-controls"
          class="flex items-center justify-center gap-1 sm:gap-2 w-full"
        >
          <UiMyButton
            color="danger"
            size="sm"
            :fullWidth="false"
            label="−"
            @click="handleDecrement"
          />
          <span
            class="text-xs sm:text-base lg:text-lg font-bold px-2 sm:px-3 py-0.5 sm:py-1 bg-linear-to-r from-orange-200 to-orange-100 text-orange-800 rounded-lg shadow-md"
            >{{ cartQuantity }}</span
          >
          <UiMyButton
            color="success"
            size="sm"
            :fullWidth="false"
            label="+"
            @click="handleIncrement"
          />
        </div>

        <div
          v-else
          key="unavailable"
          class="w-full px-2 sm:px-4 py-1 sm:py-2 bg-gray-400 text-white font-semibold rounded-lg text-center text-xs sm:text-sm"
        >
          Unavailable
        </div>
      </Transition>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Product } from '@/interfaces/ProductType';
import { computed } from 'vue';
import { useCart } from '../../composables/useCart';

interface Props {
  product: Product;
  icon?: string;
}

const props = withDefaults(defineProps<Props>(), {
  icon: '📦',
});

const { addToCart, updateQuantity, cart } = useCart();

// Υπολογίζουμε αν το προϊόν είναι στο καλάθι
const isInCart = computed(() => {
  return cart.value.some((item) => item.id === props.product.id);
});

// Υπολογίζουμε την ποσότητα του προϊόντος στο καλάθι
const cartQuantity = computed(() => {
  const item = cart.value.find((item) => item.id === props.product.id);
  return item?.quantity || 0;
});

const currencyFormat = (price: number): string => {
  return `$${price.toFixed(2)}`;
};

function handleAddClick() {
  if (props.product.stock > 0) {
    addToCart(props.product, 1);
  }
}

function handleIncrement() {
  const newQuantity = cartQuantity.value + 1;
  if (newQuantity <= props.product.stock) {
    updateQuantity(props.product.id, newQuantity);
  }
}

function handleDecrement() {
  const newQuantity = cartQuantity.value - 1;
  updateQuantity(props.product.id, newQuantity);
}
</script>

<style scoped>
.product-switch-enter-active,
.product-switch-leave-active {
  transition: all 0.3s ease;
}

.product-switch-enter-from {
  opacity: 0;
  transform: scale(0.8);
}

.product-switch-leave-to {
  opacity: 0;
  transform: scale(0.8);
}
</style>
