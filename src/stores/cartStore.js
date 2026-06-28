import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useCartStore = defineStore('cart', () => {
  // State
  const products = ref([
    { id: 1, name: 'Vue.js Handbook', price: 29.99, image: '📘' },
    { id: 2, name: 'Laravel Mastery Course', price: 49.99, image: '📗' },
    { id: 3, name: 'Mechanical Keyboard', price: 89.99, image: '⌨️' },
    { id: 4, name: 'Dark Mode Hoodie', price: 39.99, image: '👕' },
    { id: 5, name: 'Dev Sticker Pack', price: 9.99, image: '🎨' },
  ])

  const cart = ref([])

  // Getters
  const totalItems = computed(() =>
    cart.value.reduce((sum, item) => sum + item.quantity, 0)
  )

  const totalPrice = computed(() =>
    cart.value.reduce((sum, item) => sum + item.price * item.quantity, 0)
  )

  // Actions
  function addToCart(product) {
    const existing = cart.value.find(item => item.id === product.id)
    if (existing) {
      existing.quantity++
    } else {
      cart.value.push({ ...product, quantity: 1 })
    }
  }

  function removeFromCart(productId) {
    cart.value = cart.value.filter(item => item.id !== productId)
  }

  function clearCart() {
    cart.value = []
  }

  return { products, cart, totalItems, totalPrice, addToCart, removeFromCart, clearCart }
})
