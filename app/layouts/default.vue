<template>
  <div class="h-screen flex flex-col bg-linear-to-b from-gray-50 to-gray-100">
     <LayoutHeader :cartCount="cartCount" />

     <main class="flex-1 overflow-y-auto">
      <slot />
    </main>

     <LayoutFooter />
  </div>
</template>

<style>
  @import "tailwindcss";
</style>

<script setup lang="ts">
const { cart } = useCart()

const cartCount = computed(() => {
  return cart.value.reduce((total, item) => total + item.quantity, 0)
})
</script>
