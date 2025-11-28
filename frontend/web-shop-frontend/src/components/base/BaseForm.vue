<script setup lang="ts">
</script>

<template>
  <form>
    <slot></slot>
  </form>
</template>

<style scoped>
form {
  display: flex;
  flex-direction: column;
  gap: 1rem; /* Desktop */
  width: 100%;
  box-sizing: border-box;
}

@media (max-width: 768px) {
  form {
    gap: 0.8rem;
  }
}

@media (max-width: 480px) {
  form {
    gap: 0.5rem;
    padding: 0 0.5rem;
  }
}
</style>