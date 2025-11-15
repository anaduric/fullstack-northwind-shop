<script setup lang="ts">

</script>

<template>
  <div>
    <slot></slot>
  </div>
</template>

<style scoped>
div {
  flex: 2;
  background-color: #F2EAD3;
  padding: 1rem;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(52, 79, 31, 0.15);
  display: flex;
  flex-direction: column;
  margin: 2rem 5rem;
}
</style>