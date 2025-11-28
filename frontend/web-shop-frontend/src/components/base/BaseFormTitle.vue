<script setup lang="ts">
</script>

<template>
  <h2>
    <slot></slot>
  </h2>
</template>

<style scoped>
h2 {
  text-align: center;
  color: #344F1F;
  margin-bottom: 1.5rem;
  font-size: 2rem;
}

@media (max-width: 768px) {
  h2 {
    font-size: 1.6rem;
    margin-bottom: 1.2rem;
  }
}

@media (max-width: 480px) {
  h2 {
    font-size: 1.3rem;
    margin-bottom: 1rem;
  }
}
</style>