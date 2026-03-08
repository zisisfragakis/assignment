<template>
  <div class="min-h-screen flex flex-col bg-gray-50">
    <!-- Header/Navigation -->
    <header class="bg-blue-900 text-white shadow-lg">
      <nav class="container mx-auto px-4 py-4 flex justify-between items-center">
        <NuxtLink to="/" class="text-2xl font-bold">
          <span class="bg-linear-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">MyStore</span>
        </NuxtLink>
        <ul class="flex gap-6">
          <li>
            <NuxtLink to="/" class="hover:text-cyan-400 transition">Home</NuxtLink>
          </li>
          <li>
            <NuxtLink to="/cart" class="hover:text-cyan-400 transition relative">
              Cart
              <span class="absolute -top-2 -right-3 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">2</span>
            </NuxtLink>
          </li>
          <li>
            <a href="#" class="hover:text-cyan-400 transition">About</a>
          </li>
          <li>
            <a href="#" class="hover:text-cyan-400 transition">Contact</a>
          </li>
        </ul>
      </nav>
    </header>

    <!-- Main Content -->
    <main class="grow">
      <slot />
    </main>

    <!-- Footer -->
    <footer class="bg-blue-900 text-white mt-12">
      <div class="container mx-auto px-4 py-8">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 class="text-lg font-bold mb-4">About Us</h3>
            <p class="text-gray-300">Your trusted online store for premium products.</p>
          </div>
          <div>
            <h3 class="text-lg font-bold mb-4">Quick Links</h3>
            <ul class="space-y-2 text-gray-300">
              <li><a href="#" class="hover:text-cyan-400">Products</a></li>
              <li><a href="#" class="hover:text-cyan-400">Categories</a></li>
              <li><a href="#" class="hover:text-cyan-400">Deals</a></li>
            </ul>
          </div>
          <div>
            <h3 class="text-lg font-bold mb-4">Contact</h3>
            <p class="text-gray-300">Email: info@mystore.com</p>
            <p class="text-gray-300">Phone: +1 234 567 8900</p>
          </div>
        </div>
        <div class="border-t border-blue-700 pt-6 text-center text-gray-300">
          <p>&copy; 2026 MyStore. All rights reserved.</p>
        </div>
      </div>
    </footer>
  </div>
</template>

<style>
  @import "tailwindcss";
</style>
