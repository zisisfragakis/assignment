<template>
  <header class="bg-linear-to-r from-orange-500 via-red-500 to-pink-600 text-white shadow-xl">
    <nav class="container mx-auto px-3 sm:px-4 py-3 sm:py-4 flex justify-between items-center">
      <NuxtLink to="/" class="text-xl sm:text-2xl lg:text-3xl font-bold">
        <span class="bg-linear-to-r from-yellow-200 to-white bg-clip-text text-transparent drop-shadow-lg">✨ MyStore</span>
      </NuxtLink>
      <ul class="flex gap-2 sm:gap-4 lg:gap-8">
        <li>
          <NuxtLink to="/" class="text-xs sm:text-sm lg:text-base hover:text-yellow-200 transition font-semibold">Home</NuxtLink>
        </li>
        <li>
          <NuxtLink to="/cart" class="text-xs sm:text-sm lg:text-base hover:text-yellow-200 hover:cursor-pointer transition relative font-semibold">
             Cart
            <Transition name="badge" mode="out-in">
              <span v-if="cartCount > 0" :key="cartCount" class="absolute -top-4 -right-4 bg-yellow-400 text-red-600 text-xs rounded-full w-6 h-6 flex items-center justify-center font-bold shadow-lg">{{ cartCount }}</span>
            </Transition>
          </NuxtLink>
        </li>
        <li>
          <a href="#" class="text-xs sm:text-sm lg:text-base hover:text-yellow-200 transition font-semibold">About</a>
        </li>
        <li>
          <a href="#" class="text-xs sm:text-sm lg:text-base hover:text-yellow-200 transition font-semibold">Contact</a>
        </li>
      </ul>
    </nav>
  </header>
</template>

<script setup lang="ts">
interface Props {
  cartCount: number
}

defineProps<Props>()
</script>

<style scoped>
.badge-enter-active,
.badge-leave-active {
  transition: all 0.3s ease;
}

.badge-enter-from {
  opacity: 0;
  transform: scale(0.5) rotate(-180deg);
}

.badge-leave-to {
  opacity: 0;
  transform: scale(0.5) rotate(180deg);
}
</style>
