<template>
  <div class="view">
    <div class="view-header">
      <span class="badge">Exercise 3</span>
      <h2>Todo Store</h2>
      <p class="subtitle">State · Actions · Getters · CRUD</p>
    </div>

    <!-- Stats Row -->
    <div class="stats-row">
      <div class="stat-card">
        <span class="stat-num">{{ todo.totalTodos }}</span>
        <span class="stat-lbl">Total</span>
      </div>
      <div class="stat-card green">
        <span class="stat-num">{{ todo.completedTodos.length }}</span>
        <span class="stat-lbl">Done</span>
      </div>
      <div class="stat-card yellow">
        <span class="stat-num">{{ todo.pendingTodos.length }}</span>
        <span class="stat-lbl">Pending</span>
      </div>
      <div class="stat-card">
        <span class="stat-num">{{ completionPct }}%</span>
        <span class="stat-lbl">Progress</span>
      </div>
    </div>

    <!-- Progress Bar -->
    <div class="progress-track">
      <div class="progress-fill" :style="{ width: completionPct + '%' }"></div>
    </div>

    <!-- Add Todo -->
    <div class="card">
      <div class="input-row">
        <input
          v-model="newTitle"
          type="text"
          placeholder="Add a new todo..."
          @keyup.enter="addTodo"
        />
        <button class="btn btn-primary" @click="addTodo">+ Add</button>
      </div>
    </div>

    <!-- Todo List -->
    <div class="card">
      <div v-if="todo.todos.length === 0" class="empty-state">
        No todos yet — add one above ☝️
      </div>
      <TransitionGroup name="todo" tag="ul" class="todo-list">
        <li
          v-for="item in todo.todos"
          :key="item.id"
          class="todo-item"
          :class="{ completed: item.completed }"
        >
          <button class="check-btn" @click="todo.toggleTodo(item.id)">
            {{ item.completed ? '✅' : '⬜' }}
          </button>
          <span class="todo-title">{{ item.title }}</span>
          <button class="delete-btn" @click="todo.deleteTodo(item.id)">🗑</button>
        </li>
      </TransitionGroup>
    </div>

    <div class="code-hint">
      <span class="code-label">Store</span>
      <code>useTodoStore()</code>
      <span class="separator">·</span>
      <code>addTodo()</code>
      <span class="separator">·</span>
      <code>toggleTodo()</code>
      <span class="separator">·</span>
      <code>deleteTodo()</code>
      <span class="separator">·</span>
      <code>completedTodos</code>
      <span class="separator">·</span>
      <code>pendingTodos</code>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useTodoStore } from '../stores/todoStore'

const todo = useTodoStore()
const newTitle = ref('')

const completionPct = computed(() => {
  if (todo.totalTodos === 0) return 0
  return Math.round((todo.completedTodos.length / todo.totalTodos) * 100)
})

function addTodo() {
  if (newTitle.value.trim()) {
    todo.addTodo(newTitle.value)
    newTitle.value = ''
  }
}
</script>
