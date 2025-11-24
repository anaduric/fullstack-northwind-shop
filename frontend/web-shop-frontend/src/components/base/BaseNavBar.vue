<script setup lang="ts">
import { ref } from 'vue';

const menuOpen = ref(false);

function toggleMenu() {
  menuOpen.value = !menuOpen.value;
}
</script>

<template>
  <nav class="navbar" :class="{ open: menuOpen }">
    <button class="hamburger" @click="toggleMenu">☰</button>
    <slot></slot>
  </nav>
</template>

<style scoped>
.navbar {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 2rem;
  background-color: #5F7C43;
  padding: 1rem 2rem;
}

.hamburger {
  display: none;
}

@media (max-width: 768px) {
  .hamburger {
    display: block;
    margin-left: auto;
    font-size: 2rem;
    background: none;
    border: none;
    color: white;
    cursor: pointer;
  }

  .navbar {
    flex-direction: column;
    align-items: center;
    padding: 0.5rem 1rem;
  }
}
</style>