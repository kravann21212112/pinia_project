import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useUserStore = defineStore('user', () => {
  // State
  const name = ref('Kravann')
  const age = ref(20)
  const email = ref('kravann@example.com')

  // Actions
  function updateName(newName) {
    name.value = newName
  }

  function updateAge(newAge) {
    age.value = Number(newAge)
  }

  function updateEmail(newEmail) {
    email.value = newEmail
  }

  return { name, age, email, updateName, updateAge, updateEmail }
})
