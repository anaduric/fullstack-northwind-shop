<script setup lang="ts">
</script>

<template>
  <div class="form-container">
    <slot></slot>
  </div>
</template>

<style scoped>
.form-container {
  max-width: 600px;
  margin: 2rem auto;
  padding: 2rem;
  background-color: #F2EAD3;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(52, 79, 31, 0.15);
  box-sizing: border-box;
}

@media (max-width: 768px) {
  .form-container {
    max-width: 400px;
    padding: 1.5rem;
    margin: 1.5rem auto;
  }
}

@media (max-width: 480px) {
  .form-container {
    max-width: 320px;
    padding: 1rem;
    margin: 1rem auto;
  }
}
</style>