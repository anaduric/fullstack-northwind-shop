<script setup lang="ts">
</script>

<template>
  <div>
    <slot></slot>
  </div>
</template>

<style scoped>
div {
  text-align: center;
  margin-top: 1rem;
}

@media (max-width: 768px) {
  div {
    margin-top: 0.8rem;
  }
}

@media (max-width: 480px) {
  div {
    margin-top: 0.6rem;
  }
}
</style>