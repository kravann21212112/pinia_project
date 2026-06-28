<template>
  <div class="app-shell">
    <!-- Sidebar Nav -->
    <nav class="sidebar">
      <div class="sidebar-logo">
        <span class="logo-icon"></span>
        <div>
          <span class="logo-text">Pinia</span>
          <span class="logo-sub">Exercises</span>
        </div>
      </div>

      <ul class="nav-list">
        <li
          v-for="item in navItems"
          :key="item.id"
          class="nav-item"
          :class="{ active: activeTab === item.id }"
          @click="activeTab = item.id"
        >
          <span class="nav-icon">{{ item.icon }}</span>
          <div class="nav-label-wrap">
            <span class="nav-label">{{ item.label }}</span>
            <span class="nav-desc">{{ item.desc }}</span>
          </div>
          <span v-if="item.bonus" class="nav-bonus">⭐</span>
        </li>
      </ul>

      <div class="sidebar-footer">
        <button class="theme-toggle-mini" @click="theme.toggleTheme()">
          {{ theme.darkMode ? '☀️ Light' : '🌙 Dark' }}
        </button>
        <span class="sidebar-note">Passerelles Numériques</span>
      </div>
    </nav>

    <!-- Main Content -->
    <main class="main-content">
      <CounterView v-if="activeTab === 'counter'" />
      <UserView v-else-if="activeTab === 'user'" />
      <TodoView v-else-if="activeTab === 'todo'" />
      <CartView v-else-if="activeTab === 'cart'" />
      <ThemeView v-else-if="activeTab === 'theme'" />
      <BonusView v-else-if="activeTab === 'bonus'" />
    </main>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useThemeStore } from './stores/themeStore'
import CounterView from './views/CounterView.vue'
import UserView from './views/UserView.vue'
import TodoView from './views/TodoView.vue'
import CartView from './views/CartView.vue'
import ThemeView from './views/ThemeView.vue'
import BonusView from './views/BonusView.vue'

const theme = useThemeStore()
const activeTab = ref('counter')

const navItems = [
  { id: 'counter', icon: '🔢', label: 'Counter Store', desc: ' · count · doubleCount' },
  { id: 'user',    icon: '👤', label: 'User Store',    desc: ' · name, age, email' },
  { id: 'todo',    icon: '✅', label: 'Todo Store',    desc: ' · CRUD · getters' },
  { id: 'cart',    icon: '🛒', label: 'Shopping Cart', desc: ' · products · totals' },
  { id: 'theme',   icon: '🎨', label: 'Theme Store',   desc: ' · dark/light mode' },
  { id: 'bonus',   icon: '🍽️', label: 'Restaurant',   desc: 'Bonus · 3 stores', bonus: true },
]
</script>
