<script setup lang="ts">
import {useProductsStore} from '@/stores/products'
import {onMounted, onUnmounted} from 'vue'
import {ref} from "vue";
import {useRoute, useRouter} from "vue-router";
import BaseHeader from "@/components/base/BaseHeader.vue";
import BaseHeaderTitle from "@/components/base/BaseHeaderTitle.vue";
import BaseHeaderText from "@/components/base/BaseHeaderText.vue";
import ProductsFilter from "@/components/products/ProductsFilter.vue";
import ProductsTable from "@/components/products/ProductsTable.vue";

const productsStore = useProductsStore()
const route = useRoute();
const router = useRouter();
const scrollMode = ref('pagination');

function handleScroll() {
  if (scrollMode.value === "infinite") {
    const bottomOfWindow = window.innerHeight + window.scrollY >= document.documentElement.offsetHeight - 10;
    if (bottomOfWindow && productsStore.hasNextPage()) {
      productsStore.loadMoreProducts();
    }
  }
}

onMounted(() => {
  window.addEventListener("scroll", handleScroll);

  if (route.query.sort) productsStore.sortOrder = route.query.sort;
  if (route.query.name) productsStore.setSearch(route.query.name);
  if (route.query.category) productsStore.category = route.query.category;
  if (!route.query.name && !route.query.category) productsStore.loadProducts();
});

onUnmounted(() => {
  window.removeEventListener("scroll", handleScroll);
});
</script>

<template>
  <BaseHeader>
    <BaseHeaderTitle>Products</BaseHeaderTitle>
    <BaseHeaderText>
      Discover our selection of products from Northwind.
      From beverages to baked goods, each item is carefully chosen to offer quality and variety.
      Explore different categories and find exactly what you need for your kitchen.
      Enjoy our curated selection at competitive prices.
    </BaseHeaderText>
  </BaseHeader>
  <div class="shop-container">
    <ProductsFilter v-model:scrollMode="scrollMode"/>
    <ProductsTable/>
  </div>
</template>

<style scoped>
.shop-container {
  display: flex;
  gap: 2rem;
  padding: 2rem;
  background-color: #F9F5F0;
  align-items: flex-start;
  flex-wrap: wrap;
}

.shop-container > *:first-child {
  flex: 0 0 600px;
  max-width: 600px;
}

.shop-container > *:last-child {
  flex: 1;
  min-width: 300px;
}

@media (max-width: 1363px) {
  .shop-container {
    flex-direction: column;
  }

  .shop-container > *:first-child,
  .shop-container > *:last-child {
    width: 100%;
    max-width: 100%;
    min-width: 0;
  }
}

@media (max-width: 768px) {
  .shop-container {
    flex-direction: column;
    padding: 1.5rem;
    gap: 1.5rem;
  }

  .shop-container > * {
    width: 100%;
    max-width: 100%;
  }
}

@media (max-width: 480px) {
  .shop-container {
    padding: 1rem;
    gap: 1rem;
  }

  .shop-container > * {
    width: 100%;
  }
}
</style>