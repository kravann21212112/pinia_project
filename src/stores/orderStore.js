import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useOrderStore = defineStore('order', () => {
  // State
  const orderItems = ref([])
  const tableNumber = ref(1)
  const orderHistory = ref([])
  let orderId = ref(1)

  // Getters
  const orderTotal = computed(() =>
    orderItems.value.reduce((sum, item) => sum + item.price * item.qty, 0)
  )

  const orderCount = computed(() =>
    orderItems.value.reduce((sum, item) => sum + item.qty, 0)
  )

  const isEmpty = computed(() => orderItems.value.length === 0)

  const averageOrderValue = computed(() => {
    if (orderHistory.value.length === 0) return 0
    const total = orderHistory.value.reduce((sum, o) => sum + o.total, 0)
    return total / orderHistory.value.length
  })

  // Actions
  function addItem(menuItem) {
    const existing = orderItems.value.find(i => i.id === menuItem.id)
    if (existing) {
      existing.qty++
    } else {
      orderItems.value.push({ ...menuItem, qty: 1 })
    }
  }

  function removeItem(id) {
    orderItems.value = orderItems.value.filter(i => i.id !== id)
  }

  function updateQty(id, delta) {
    const item = orderItems.value.find(i => i.id === id)
    if (!item) return
    item.qty += delta
    if (item.qty <= 0) removeItem(id)
  }

  function setTable(num) {
    tableNumber.value = num
  }

  function placeOrder() {
    if (isEmpty.value) return
    orderHistory.value.unshift({
      id: orderId.value++,
      table: tableNumber.value,
      items: orderItems.value.map(i => ({ ...i })),
      total: orderTotal.value,
      time: new Date().toLocaleTimeString(),
    })
    orderItems.value = []
  }

  function clearOrder() {
    orderItems.value = []
  }

  return {
    orderItems, tableNumber, orderHistory,
    orderTotal, orderCount, isEmpty, averageOrderValue,
    addItem, removeItem, updateQty, setTable, placeOrder, clearOrder
  }
})
