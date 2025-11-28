<script setup lang="ts">

</script>

<template>
  <h1 class="title">
    <slot></slot>
  </h1>
</template>

<style scoped>
.title {
  font-size: 1.6rem;
  margin-top: 1rem;
  color: #F4991A;
  text-align: center;
  padding: 0 1rem;
}

@media (min-width: 480px) {
  .title {
    font-size: 2rem;
  }
}

@media (min-width: 768px) {
  .title {
    font-size: 2.5rem;
  }
}

@media (min-width: 1024px) {
  .title {
    font-size: 3rem;
  }
}
</style>

