<template>
  <div class="view">
    <div class="view-header">
      <span class="badge bonus">⭐ Bonus</span>
      <h2>Restaurant Ordering System</h2>
      <p class="subtitle">3 Pinia stores · 7 actions · 7 getters · Cross-store composition</p>

      <div class="store-pills">
        <span class="pill">useMenuStore</span>
        <span class="pill">useOrderStore</span>
        <span class="pill">useStatsStore</span>
      </div>
    </div>

    <!-- Table Selector -->
    <div class="card table-card">
      <span class="card-title">🪑 Table</span>
      <div class="table-btns">
        <button
          v-for="n in 8"
          :key="n"
          class="table-btn"
          :class="{ active: order.tableNumber === n }"
          @click="order.setTable(n)"
        >
          {{ n }}
        </button>
      </div>
    </div>

    <div class="restaurant-layout">
      <!-- Menu Panel -->
      <div class="menu-panel">
        <h3 class="section-title">📋 Menu</h3>

        <!-- Category Filter -->
        <div class="category-filter">
          <button
            v-for="cat in menu.categories"
            :key="cat"
            class="cat-btn"
            :class="{ active: menu.selectedCategory === cat }"
            @click="menu.setCategory(cat)"
          >
            {{ cat }}
          </button>
        </div>

        <div class="menu-grid">
          <div
            v-for="item in menu.filteredItems"
            :key="item.id"
            class="menu-item-card"
            @click="order.addItem(item)"
          >
            <span class="menu-emoji">{{ item.emoji }}</span>
            <div class="menu-item-info">
              <span class="menu-item-name">{{ item.name }}</span>
              <span class="menu-item-desc">{{ item.description }}</span>
            </div>
            <span class="menu-item-price">${{ item.price.toFixed(2) }}</span>
          </div>
        </div>
      </div>

      <!-- Order Panel -->
      <div class="order-panel">
        <h3 class="section-title">
          🧾 Order – Table {{ order.tableNumber }}
          <span v-if="order.orderCount > 0" class="badge-count">{{ order.orderCount }}</span>
        </h3>

        <div v-if="order.isEmpty" class="card empty-state">
          Tap a dish to add it to the order
        </div>

        <div v-else class="card">
          <div v-for="item in order.orderItems" :key="item.id" class="order-item">
            <span class="order-emoji">{{ item.emoji }}</span>
            <div class="order-item-info">
              <span class="order-item-name">{{ item.name }}</span>
              <span class="order-item-price">${{ (item.price * item.qty).toFixed(2) }}</span>
            </div>
            <div class="qty-controls">
              <button class="qty-btn" @click="order.updateQty(item.id, -1)">−</button>
              <span class="qty-val">{{ item.qty }}</span>
              <button class="qty-btn" @click="order.updateQty(item.id, 1)">+</button>
            </div>
          </div>

          <div class="order-footer">
            <div class="total-row big">
              <span>Total</span>
              <span>${{ order.orderTotal.toFixed(2) }}</span>
            </div>
            <div class="btn-row">
              <button class="btn btn-ghost" @click="order.clearOrder()">✕ Clear</button>
              <button class="btn btn-primary" @click="order.placeOrder()">✓ Place Order</button>
            </div>
          </div>
        </div>

        <!-- Stats (from statsStore) -->
        <h3 class="section-title mt">📊 Stats <span class="tag">statsStore</span></h3>
        <div class="card stats-compact">
          <div class="stats-grid-2">
            <div class="stat-c">
              <span class="stat-num-sm">{{ stats.totalOrdersPlaced }}</span>
              <span class="stat-lbl">Orders</span>
            </div>
            <div class="stat-c">
              <span class="stat-num-sm">${{ stats.totalRevenue.toFixed(2) }}</span>
              <span class="stat-lbl">Revenue</span>
            </div>
          </div>
          <div v-if="stats.mostOrderedItem" class="top-item">
            🏆 Top: <strong>{{ stats.mostOrderedItem.name }}</strong>
            ({{ stats.mostOrderedItem.qty }} ordered)
          </div>
          <div v-else class="top-item muted">Place some orders to see stats</div>
        </div>

        <!-- Order History -->
        <h3 class="section-title mt">📜 History</h3>
        <div v-if="order.orderHistory.length === 0" class="card empty-state">
          No orders yet
        </div>
        <div v-else class="history-list">
          <div
            v-for="hist in order.orderHistory"
            :key="hist.id"
            class="history-card"
          >
            <div class="history-header">
              <span>Order #{{ hist.id }} · Table {{ hist.table }}</span>
              <span class="history-time">{{ hist.time }}</span>
            </div>
            <div class="history-items">
              <span v-for="(i, idx) in hist.items" :key="idx">
                {{ i.emoji }} {{ i.name }} ×{{ i.qty }}<span v-if="idx < hist.items.length - 1">, </span>
              </span>
            </div>
            <div class="history-total">${{ hist.total.toFixed(2) }}</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useMenuStore } from '../stores/menuStore'
import { useOrderStore } from '../stores/orderStore'
import { useStatsStore } from '../stores/statsStore'

const menu = useMenuStore()
const order = useOrderStore()
const stats = useStatsStore()
</script>
