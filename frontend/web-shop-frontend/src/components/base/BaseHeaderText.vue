<script setup lang="ts">
</script>

<template>
  <p>
    <slot></slot>
  </p>
</template>

<style scoped>
p {
  font-size: 1rem;
  color: #344F1F;
  line-height: 1.5rem;
  max-width: 600px;
  margin: 0 auto;
  text-align: center;
}

@media (max-width: 768px) {
  p {
    font-size: 0.95rem;
    max-width: 90%;
  }
}

@media (max-width: 480px) {
  p {
    font-size: 0.9rem;
    max-width: 95%;
  }
}
</style>