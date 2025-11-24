<script setup>
import { useProductsStore } from "@/stores/products";
import BaseButton from "@/components/base/BaseButton.vue";

const productsStore = useProductsStore();
</script>

<template>
  <div v-if="productsStore.getTotalPages() > 1" class="pagination">
    <BaseButton @click="productsStore.prevPage" :disabled="productsStore.offset === 0">
      Previous
    </BaseButton>
    <span>Page {{ productsStore.getCurrentPage() }} of {{ productsStore.getTotalPages() }}</span>
    <BaseButton @click="productsStore.nextPage" :disabled="!productsStore.hasNextPage()">
      Next
    </BaseButton>
  </div>
</template>

<style scoped>
.pagination {
  margin-top: 1rem;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 1rem;
  font-weight: 600;
  color: #344F1F;
}
</style>