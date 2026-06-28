<template>
  <div class="view">
    <div class="view-header">
      <span class="badge">Exercise 1</span>
      <h2>Counter Store</h2>
      <p class="subtitle">State · Actions · Getters</p>
    </div>

    <div class="card counter-card">
      <div class="counter-display">
        <div class="count-block">
          <span class="count-label">Count</span>
          <span class="count-value" :class="{ negative: counter.count < 0 }">{{ counter.count }}</span>
        </div>
        <div class="divider-v"></div>
        <div class="count-block">
          <span class="count-label">Double Count <span class="tag">getter</span></span>
          <span class="count-value accent">{{ counter.doubleCount }}</span>
        </div>
      </div>

      <div class="btn-row">
        <button class="btn btn-danger" @click="counter.decrement()">− Decrement</button>
        <button class="btn btn-ghost" @click="counter.reset()">↺ Reset</button>
        <button class="btn btn-primary" @click="counter.increment()">+ Increment</button>
      </div>
    </div>

    <div class="code-hint">
      <span class="code-label">Store</span>
      <code>useCounterStore()</code>
      <span class="separator">·</span>
      <code>count</code>
      <span class="separator">·</span>
      <code>doubleCount</code>
      <span class="separator">·</span>
      <code>increment()</code>
      <span class="separator">·</span>
      <code>decrement()</code>
      <span class="separator">·</span>
      <code>reset()</code>
    </div>
  </div>
</template>

<script setup>
import { useCounterStore } from '../stores/counterStore'
const counter = useCounterStore()
</script>
