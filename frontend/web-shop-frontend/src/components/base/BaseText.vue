<script setup lang="ts">

</script>

<template>
  <p class="text">
    <slot></slot>
  </p>
</template>

<style scoped>
.text {
  font-size: 1rem;
  margin-bottom: 2rem;
  color: #F9F5F0;
  text-align: center;
  padding: 0 1rem;
}

@media (min-width: 480px) {
  .text {
    font-size: 1.1rem;
  }
}

@media (min-width: 768px) {
  .text {
    font-size: 1.2rem;
    max-width: 600px;
    margin: 0 auto 2rem;
  }
}
</style>