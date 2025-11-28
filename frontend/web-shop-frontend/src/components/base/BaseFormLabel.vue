<script setup lang="ts">
</script>

<template>
  <label>
    <slot></slot>
  </label>
</template>

<style scoped>
label {
  font-weight: 600;
  color: #344F1F;
  margin-bottom: 0.3rem;
  font-size: 1rem;
}

@media (max-width: 768px) {
  label {
    font-size: 0.9rem;
    margin-bottom: 0.25rem;
  }
}

@media (max-width: 480px) {
  label {
    font-size: 0.8rem;
    margin-bottom: 0.2rem;
  }
}
</style>
