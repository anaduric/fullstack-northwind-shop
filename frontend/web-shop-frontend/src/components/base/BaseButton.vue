<script setup lang="ts">
</script>

<template>
  <button class="base-btn">
    <slot></slot>
  </button>
</template>

<style scoped>
.base-btn {
  background-color: #F4991A;
  color: #F9F5F0;
  border: none;
  border-radius: 40px;
  padding: 0.25rem 0.6rem;
  font-weight: 500;
  font-size: 0.8rem;
  cursor: pointer;
  transition: background-color 0.25s ease, color 0.25s ease;
  box-shadow: 0 1px 2px rgba(52, 79, 31, 0.1);
  width: auto;
  align-self: center;
}

.base-btn:hover {
  background-color: #FFD86A;
  color: #344F1F;
}

.base-btn:active {
  box-shadow: 0 1px 1px rgba(52, 79, 31, 0.1);
}

.base-btn:disabled {
  background-color: #E0D9C5;
  color: #A0A090;
  cursor: not-allowed;
  box-shadow: none;
  transform: none;
}

@media (max-width: 768px) {
  .base-btn {
    padding: 0.2rem 0.5rem;
    font-size: 0.75rem;
  }
}

@media (max-width: 480px) {
  .base-btn {
    padding: 0.15rem 0.4rem;
    font-size: 0.7rem;
  }
}
</style>

