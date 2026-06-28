import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useMenuStore = defineStore('menu', () => {
  const categories = ref(['🍕 Pizza', '🍔 Burger', '🥗 Salad', '🍜 Noodles', '🧃 Drinks'])

  const items = ref([
    { id: 1, name: 'Margherita', category: '🍕 Pizza', price: 8.50, emoji: '🍕', description: 'Tomato, mozzarella, basil' },
    { id: 2, name: 'Pepperoni', category: '🍕 Pizza', price: 10.00, emoji: '🍕', description: 'Pepperoni, cheese, tomato' },
    { id: 3, name: 'BBQ Chicken', category: '🍔 Burger', price: 9.00, emoji: '🍔', description: 'Grilled chicken, BBQ sauce' },
    { id: 4, name: 'Classic Smash', category: '🍔 Burger', price: 8.00, emoji: '🍔', description: 'Double patty, cheddar, pickles' },
    { id: 5, name: 'Caesar Salad', category: '🥗 Salad', price: 7.50, emoji: '🥗', description: 'Romaine, croutons, parmesan' },
    { id: 6, name: 'Greek Salad', category: '🥗 Salad', price: 7.00, emoji: '🥗', description: 'Feta, olives, cucumber, tomato' },
    { id: 7, name: 'Ramen', category: '🍜 Noodles', price: 11.00, emoji: '🍜', description: 'Broth, noodles, egg, pork' },
    { id: 8, name: 'Pad Thai', category: '🍜 Noodles', price: 10.50, emoji: '🍜', description: 'Rice noodles, tamarind, peanuts' },
    { id: 9, name: 'Mango Juice', category: '🧃 Drinks', price: 3.00, emoji: '🧃', description: 'Fresh mango blend' },
    { id: 10, name: 'Iced Coffee', category: '🧃 Drinks', price: 3.50, emoji: '☕', description: 'Cold brew over ice' },
  ])

  const selectedCategory = ref(null)

  const filteredItems = computed(() =>
    selectedCategory.value
      ? items.value.filter(i => i.category === selectedCategory.value)
      : items.value
  )

  function setCategory(cat) {
    selectedCategory.value = cat === selectedCategory.value ? null : cat
  }

  return { categories, items, selectedCategory, filteredItems, setCategory }
})
