<template>
  <div class="view">
    <div class="view-header">
      <span class="badge">Exercise 2</span>
      <h2>User Store</h2>
      <p class="subtitle">State · Actions · Form binding</p>
    </div>

    <div class="two-col">
      <!-- Profile Display -->
      <div class="card">
        <h3 class="card-title">👤 Profile</h3>
        <div class="profile-grid">
          <div class="profile-row">
            <span class="profile-key">Name</span>
            <span class="profile-val">{{ user.name }}</span>
          </div>
          <div class="profile-row">
            <span class="profile-key">Age</span>
            <span class="profile-val">{{ user.age }} <span class="tag">years</span></span>
          </div>
          <div class="profile-row">
            <span class="profile-key">Email</span>
            <span class="profile-val">{{ user.email }}</span>
          </div>
        </div>
      </div>

      <!-- Update Form -->
      <div class="card">
        <h3 class="card-title">✏️ Update Info</h3>
        <div class="form-group">
          <label>Name</label>
          <div class="input-row">
            <input v-model="form.name" type="text" placeholder="Enter name" />
            <button class="btn btn-sm btn-primary" @click="saveName">Save</button>
          </div>
        </div>
        <div class="form-group">
          <label>Age</label>
          <div class="input-row">
            <input v-model="form.age" type="number" min="0" max="120" placeholder="Enter age" />
            <button class="btn btn-sm btn-primary" @click="saveAge">Save</button>
          </div>
        </div>
        <div class="form-group">
          <label>Email</label>
          <div class="input-row">
            <input v-model="form.email" type="email" placeholder="Enter email" />
            <button class="btn btn-sm btn-primary" @click="saveEmail">Save</button>
          </div>
        </div>
      </div>
    </div>

    <div class="code-hint">
      <span class="code-label">Store</span>
      <code>useUserStore()</code>
      <span class="separator">·</span>
      <code>updateName()</code>
      <span class="separator">·</span>
      <code>updateAge()</code>
      <span class="separator">·</span>
      <code>updateEmail()</code>
    </div>
  </div>
</template>

<script setup>
import { reactive } from 'vue'
import { useUserStore } from '../stores/userStore'

const user = useUserStore()

const form = reactive({
  name: user.name,
  age: user.age,
  email: user.email,
})

function saveName() {
  if (form.name.trim()) user.updateName(form.name.trim())
}
function saveAge() {
  if (form.age > 0) user.updateAge(form.age)
}
function saveEmail() {
  if (form.email.trim()) user.updateEmail(form.email.trim())
}
</script>
