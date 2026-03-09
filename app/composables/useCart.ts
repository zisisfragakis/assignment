import { ref, readonly, computed } from 'vue'
import type { Product } from '@/interfaces/ProductType'

interface CartItem extends Product {
  quantity: number
}

const cart = ref<CartItem[]>([])

export function useCart() {
  function addToCart(product: Product, quantity: number = 1) {
    const existingItem = cart.value.find(item => item.id === product.id)
    
    if (existingItem) {
      existingItem.quantity += quantity
    } else {
      cart.value.push({
        ...product,
        quantity
      })
    }
  }

  function removeFromCart(productId: number) {
    const index = cart.value.findIndex(item => item.id === productId)
    if (index > -1) {
      cart.value.splice(index, 1)
    }
  }

  function updateQuantity(productId: number, quantity: number) {
    const item = cart.value.find(item => item.id === productId)
    if (item) {
      if (quantity <= 0) {
        removeFromCart(productId)
      } else {
        item.quantity = quantity
      }
    }
  }

  function clearCart() {
    cart.value = []
  }

  function getCartItems() {
    return cart.value
  }

  function getCartTotal() {
    return cart.value.reduce((total, item) => total + (item.price * item.quantity), 0)
  }

  function getCartCount() {
    return cart.value.reduce((count, item) => count + item.quantity, 0)
  }

  return {
    cart: readonly(cart),
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    getCartItems,
    getCartTotal,
    getCartCount
  }
}
