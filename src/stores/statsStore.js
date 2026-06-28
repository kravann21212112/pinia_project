import { defineStore } from 'pinia'
import { computed } from 'vue'
import { useOrderStore } from './orderStore'

export const useStatsStore = defineStore('stats', () => {
  const orderStore = useOrderStore()

  // Getters (cross-store derived state)
  const totalRevenue = computed(() =>
    orderStore.orderHistory.reduce((sum, o) => sum + o.total, 0)
  )

  const totalOrdersPlaced = computed(() => orderStore.orderHistory.length)

  const mostOrderedItem = computed(() => {
    const counts = {}
    orderStore.orderHistory.forEach(order => {
      order.items.forEach(item => {
        counts[item.name] = (counts[item.name] || 0) + item.qty
      })
    })
    const sorted = Object.entries(counts).sort((a, b) => b[1] - a[1])
    return sorted.length > 0 ? { name: sorted[0][0], qty: sorted[0][1] } : null
  })

  const revenueByCategory = computed(() => {
    const catRevenue = {}
    orderStore.orderHistory.forEach(order => {
      order.items.forEach(item => {
        const cat = item.category
        catRevenue[cat] = (catRevenue[cat] || 0) + item.price * item.qty
      })
    })
    return Object.entries(catRevenue)
      .map(([cat, total]) => ({ cat, total }))
      .sort((a, b) => b.total - a.total)
  })

  return { totalRevenue, totalOrdersPlaced, mostOrderedItem, revenueByCategory }
})
