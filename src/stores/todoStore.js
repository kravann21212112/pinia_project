import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useTodoStore = defineStore('todo', () => {
  // State
  const todos = ref([
    { id: 1, title: 'Learn Pinia', completed: true },
    { id: 2, title: 'Build a Vue app', completed: false },
    { id: 3, title: 'Master Composition API', completed: false },
  ])
  let nextId = ref(4)

  // Getters
  const completedTodos = computed(() => todos.value.filter(t => t.completed))
  const pendingTodos = computed(() => todos.value.filter(t => !t.completed))
  const totalTodos = computed(() => todos.value.length)

  // Actions
  function addTodo(title) {
    if (!title.trim()) return
    todos.value.push({
      id: nextId.value++,
      title: title.trim(),
      completed: false,
    })
  }

  function deleteTodo(id) {
    todos.value = todos.value.filter(t => t.id !== id)
  }

  function toggleTodo(id) {
    const todo = todos.value.find(t => t.id === id)
    if (todo) todo.completed = !todo.completed
  }

  return { todos, completedTodos, pendingTodos, totalTodos, addTodo, deleteTodo, toggleTodo }
})
