<template>
  <div class="min-h-screen bg-linear-to-br from-purple-900 to-purple-800 text-white">
    <div class="container mx-auto px-4 py-8">
      <h1 class="text-4xl font-bold mb-8">Shopping Cart</h1>
      <div class="max-w-2xl">
        <table class="w-full border-collapse">
          <thead>
            <tr class="border-b-2 border-purple-400">
              <th class="text-left py-4">Product</th>
              <th class="text-right py-4">Price</th>
              <th class="text-right py-4">Quantity</th>
              <th class="text-right py-4">Total</th>
            </tr>
          </thead>
          <tbody>
            <tr class="border-b border-purple-400">
              <td class="py-4">Product 1</td>
              <td class="text-right">$99.99</td>
              <td class="text-right">1</td>
              <td class="text-right">$99.99</td>
            </tr>
            <tr class="border-b border-purple-400">
              <td class="py-4">Product 2</td>
              <td class="text-right">$149.99</td>
              <td class="text-right">1</td>
              <td class="text-right">$149.99</td>
            </tr>
          </tbody>
        </table>
        <div class="mt-8 text-right">
          <p class="text-2xl font-bold mb-4">Total: $249.98</p>
          <button class="bg-cyan-500 hover:bg-cyan-600 px-6 py-3 rounded-lg mr-4">Checkout</button>
          <NuxtLink to="/" class="bg-gray-600 hover:bg-gray-700 px-6 py-3 rounded-lg inline-block">Continue Shopping</NuxtLink>
        </div>
      </div>
    </div>
  </div>
</template>

<style>
  @import "tailwindcss";
</style>
