<template>
  <div class="min-h-screen bg-linear-to-b from-gray-50 to-gray-100">
    <div class="container mx-auto px-3 sm:px-4 py-6 sm:py-8 lg:py-12">
      <h1 class="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 sm:mb-8 text-transparent bg-linear-to-r from-orange-500 to-red-500 bg-clip-text">🛒 Shopping Cart</h1>

      <div v-if="cartItems.length === 0" class="text-center py-12 sm:py-20">
        <p class="text-lg sm:text-xl lg:text-2xl text-gray-600 mb-4 sm:mb-8">Your cart is empty</p>
        <NuxtLink to="/" class="inline-block">
          <UiMyButton 
            color="primary"
            size="md"
            :fullWidth="false"
            label="Continue Shopping"
          />
        </NuxtLink>
      </div>

      <div v-else class="max-w-4xl mx-auto">
        <div class="bg-white rounded-2xl shadow-lg overflow-hidden border border-orange-100">
          <table class="w-full">
            <thead>
              <tr class="bg-linear-to-r from-orange-500 to-red-500 text-white">
                <th class="text-left py-2 sm:py-3 lg:py-4 px-2 sm:px-3 lg:px-6 font-bold text-xs sm:text-sm lg:text-base">Product</th>
                <th class="text-right py-2 sm:py-3 lg:py-4 px-2 sm:px-3 lg:px-6 font-bold text-xs sm:text-sm lg:text-base">Price</th>
                <th class="text-right py-2 sm:py-3 lg:py-4 px-2 sm:px-3 lg:px-6 font-bold text-xs sm:text-sm lg:text-base">Qty</th>
                <th class="text-right py-2 sm:py-3 lg:py-4 px-2 sm:px-3 lg:px-6 font-bold text-xs sm:text-sm lg:text-base">Total</th>
                <th class="text-right py-2 sm:py-3 lg:py-4 px-2 sm:px-3 lg:px-6 font-bold text-xs sm:text-sm lg:text-base">Action</th>
              </tr>
            </thead>
            <TransitionGroup name="cart-item" tag="tbody" class="w-full">
              <tr v-for="item in cartItems" :key="item.id" class="border-b border-gray-200 hover:bg-orange-50 transition">
                <td class="py-2 sm:py-3 lg:py-4 px-2 sm:px-3 lg:px-6 font-semibold text-gray-800 text-xs sm:text-sm lg:text-base">{{ item.name }}</td>
                <td class="text-right py-2 sm:py-3 lg:py-4 px-2 sm:px-3 lg:px-6 text-orange-600 font-bold text-xs sm:text-sm lg:text-base">${{ item.price.toFixed(2) }}</td>
                <td class="text-right py-2 sm:py-3 lg:py-4 px-2 sm:px-3 lg:px-6">
                  <div class="flex items-center justify-end gap-1 sm:gap-2">
                    <UiMyButton 
                      color="danger"
                      size="sm"
                      :fullWidth="false"
                      label="−"
                      @click="decrementQty(item.id)"
                    />
                    <span class="text-xs sm:text-sm lg:text-lg font-bold px-2 sm:px-3 lg:px-4 py-0.5 sm:py-1 lg:py-1 bg-linear-to-r from-orange-200 to-orange-100 text-orange-800 rounded-lg min-w-8 sm:min-w-10 lg:min-w-12 text-center">{{ item.quantity }}</span>
                    <UiMyButton 
                      color="success"
                      size="sm"
                      :fullWidth="false"
                      label="+"
                      @click="incrementQty(item.id)"
                    />
                  </div>
                </td>
                <td class="text-right py-2 sm:py-3 lg:py-4 px-2 sm:px-3 lg:px-6 font-bold text-gray-800 text-xs sm:text-sm lg:text-base">${{ (item.price * item.quantity).toFixed(2) }}</td>
                <td class="text-right py-2 sm:py-3 lg:py-4 px-2 sm:px-3 lg:px-6">
                  <UiMyButton
                    color="danger"
                    size="sm"
                    label="Remove"
                    @click="removeItem(item.id)"
                  />
                </td>
              </tr>
            </TransitionGroup>
          </table>
        </div>

        <div class="mt-4 sm:mt-6 lg:mt-8 bg-white rounded-2xl shadow-lg p-4 sm:p-6 lg:p-8 border border-orange-100">
          <div class="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-4 sm:mb-6 gap-3 sm:gap-0">
            <p class="text-lg sm:text-2xl lg:text-3xl font-bold text-gray-800">Total:</p>
            <p class="text-2xl sm:text-3xl lg:text-4xl font-bold text-transparent bg-linear-to-r from-orange-500 to-red-500 bg-clip-text">${{ cartTotal.toFixed(2) }}</p>
          </div>
          <div class="flex flex-col sm:flex-row gap-2 sm:gap-4 justify-end">
            <UiMyButton 
              color="primary"
              size="md"
              label="Checkout"
            />
            <NuxtLink to="/" class="w-full sm:w-auto">
              <UiMyButton 
                color="gray"
                size="md"
                label="Continue Shopping"
              />
            </NuxtLink>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const { cart, removeFromCart, updateQuantity, getCartTotal } = useCart()

const cartItems = computed(() => cart.value)
const cartTotal = computed(() => getCartTotal())

function removeItem(productId: number) {
  removeFromCart(productId)
}

function updateQty(productId: number, quantity: number) {
  updateQuantity(productId, quantity)
}

function incrementQty(productId: number) {
  const item = cart.value.find(i => i.id === productId)
  if (item) {
    updateQuantity(productId, item.quantity + 1)
  }
}

function decrementQty(productId: number) {
  const item = cart.value.find(i => i.id === productId)
  if (item) {
    updateQuantity(productId, item.quantity - 1)
  }
}
</script>

<style>
  @import "tailwindcss";

  .cart-item-enter-active,
  .cart-item-leave-active {
    transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  }

  .cart-item-enter-from {
    opacity: 0;
    transform: translateX(-30px);
  }

  .cart-item-leave-to {
    opacity: 0;
    transform: translateX(30px);
  }

  .cart-item-move {
    transition: transform 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  }
</style>
