<template>
  <div class="min-h-screen bg-linear-to-br from-blue-900 to-blue-800 text-white">
    <div class="container mx-auto px-4 py-8">
      <h1 class="text-4xl font-bold mb-8">Welcome to Home Page</h1>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div class="bg-blue-700 p-6 rounded-lg">
          <h2 class="text-2xl font-bold mb-2">Product 1</h2>
          <p class="mb-4">Price: $99.99</p>
          <button class="bg-cyan-500 hover:bg-cyan-600 px-4 py-2 rounded">Add to Cart</button>
        </div>
        <div class="bg-blue-700 p-6 rounded-lg">
          <h2 class="text-2xl font-bold mb-2">Product 2</h2>
          <p class="mb-4">Price: $149.99</p>
          <button class="bg-cyan-500 hover:bg-cyan-600 px-4 py-2 rounded">Add to Cart</button>
        </div>
        <div class="bg-blue-700 p-6 rounded-lg">
          <h2 class="text-2xl font-bold mb-2">Product 3</h2>
          <p class="mb-4">Price: $199.99</p>
          <button class="bg-cyan-500 hover:bg-cyan-600 px-4 py-2 rounded">Add to Cart</button>
        </div>
      </div>
      <div class="mt-8">
        <NuxtLink to="/cart" class="bg-green-500 hover:bg-green-600 px-6 py-3 rounded-lg inline-block">Go to Cart</NuxtLink>
      </div>
    </div>
  </div>
</template>

<style>
  @import "tailwindcss";
</style>
