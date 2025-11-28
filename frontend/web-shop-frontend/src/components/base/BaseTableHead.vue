<script setup lang="ts">

</script>

<template>
  <th>
    <slot></slot>
  </th>
</template>

<style scoped>
th {
  text-align: left;
  background-color: #F4991A;
  color: #F9F5F0;
  padding: 0.6rem;
}

@media (max-width: 768px) {
  th {
    padding: 0.2rem;
    font-size: 0.6rem;
  }
}

@media (max-width: 480px) {
  th {
    padding: 0.2rem;
    font-size: 0.6rem;
  }
}
</style>
