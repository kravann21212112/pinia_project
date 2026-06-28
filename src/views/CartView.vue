<template>
  <div class="view">
    <div class="view-header">
      <span class="badge">Exercise 4</span>
      <h2>Shopping Cart</h2>
      <p class="subtitle">State · Actions · Getters · Cart logic</p>
    </div>

    <div class="two-col cart-layout">
      <!-- Products -->
      <div>
        <h3 class="section-title">🛍 Products</h3>
        <div class="product-grid">
          <div v-for="product in cart.products" :key="product.id" class="product-card">
            <span class="product-emoji">{{ product.image }}</span>
            <div class="product-info">
              <span class="product-name">{{ product.name }}</span>
              <span class="product-price">${{ product.price.toFixed(2) }}</span>
            </div>
            <button class="btn btn-sm btn-primary" @click="cart.addToCart(product)">
              Add
            </button>
          </div>
        </div>
      </div>

      <!-- Cart -->
      <div>
        <h3 class="section-title">🛒 Cart
          <span v-if="cart.totalItems > 0" class="badge-count">{{ cart.totalItems }}</span>
        </h3>

        <div v-if="cart.cart.length === 0" class="card empty-state">
          Cart is empty — add some products!
        </div>

        <div v-else class="card cart-card">
          <div v-for="item in cart.cart" :key="item.id" class="cart-item">
            <span class="cart-emoji">{{ item.image }}</span>
            <div class="cart-item-info">
              <span class="cart-item-name">{{ item.name }}</span>
              <span class="cart-item-sub">× {{ item.quantity }} · ${{ (item.price * item.quantity).toFixed(2) }}</span>
            </div>
            <button class="delete-btn" @click="cart.removeFromCart(item.id)">✕</button>
          </div>

          <div class="cart-footer">
            <div class="total-row">
              <span>Items</span>
              <span>{{ cart.totalItems }}</span>
            </div>
            <div class="total-row big">
              <span>Total</span>
              <span>${{ cart.totalPrice.toFixed(2) }}</span>
            </div>
            <button class="btn btn-danger full-width" @click="cart.clearCart()">🗑 Clear Cart</button>
          </div>
        </div>
      </div>
    </div>

    <div class="code-hint">
      <span class="code-label">Store</span>
      <code>useCartStore()</code>
      <span class="separator">·</span>
      <code>addToCart()</code>
      <span class="separator">·</span>
      <code>removeFromCart()</code>
      <span class="separator">·</span>
      <code>clearCart()</code>
      <span class="separator">·</span>
      <code>totalItems</code>
      <span class="separator">·</span>
      <code>totalPrice</code>
    </div>
  </div>
</template>

<script setup>
import { useCartStore } from '../stores/cartStore'
const cart = useCartStore()
</script>
