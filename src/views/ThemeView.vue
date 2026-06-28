<template>
  <div class="view">
    <div class="view-header">
      <span class="badge">Exercise 5</span>
      <h2>Theme Store</h2>
      <p class="subtitle">State · Action · Global UI</p>
    </div>

    <div class="card theme-card">
      <div class="theme-display">
        <span class="theme-icon">{{ theme.darkMode ? '🌙' : '☀️' }}</span>
        <div>
          <p class="theme-mode">{{ theme.darkMode ? 'Dark Mode' : 'Light Mode' }}</p>
          <p class="theme-sub">{{ theme.darkMode ? 'Easy on the eyes at night' : 'Classic bright interface' }}</p>
        </div>
      </div>

      <button class="btn btn-primary toggle-btn" @click="theme.toggleTheme()">
        {{ theme.darkMode ? '☀️ Switch to Light' : '🌙 Switch to Dark' }}
      </button>

      <div class="theme-state-display">
        <span class="code-label">State</span>
        <code>darkMode: <strong>{{ theme.darkMode }}</strong></code>
      </div>
    </div>

    <!-- Preview Panel -->
    <div class="card preview-card">
      <h3 class="card-title">Preview</h3>
      <p class="preview-text">
        This whole app responds to the theme toggle above. The <code>data-theme</code> attribute is set on
        <code>&lt;html&gt;</code> and CSS variables switch accordingly throughout all exercises.
      </p>
      <div class="preview-swatches">
        <div class="swatch" style="background: var(--bg)">--bg</div>
        <div class="swatch" style="background: var(--surface)">--surface</div>
        <div class="swatch" style="background: var(--border)">--border</div>
        <div class="swatch" style="background: var(--text); color: var(--bg)">--text</div>
        <div class="swatch" style="background: var(--accent); color: white">--accent</div>
      </div>
    </div>

    <div class="code-hint">
      <span class="code-label">Store</span>
      <code>useThemeStore()</code>
      <span class="separator">·</span>
      <code>darkMode</code>
      <span class="separator">·</span>
      <code>toggleTheme()</code>
    </div>
  </div>
</template>

<script setup>
import { useThemeStore } from '../stores/themeStore'
const theme = useThemeStore()
</script>
