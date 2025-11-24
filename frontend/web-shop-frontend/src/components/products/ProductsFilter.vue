<script setup>
import {ref} from 'vue'
import {useProductsStore} from '@/stores/products'
import BaseButton from '@/components/base/BaseButton.vue'
import MiniCart from "@/components/products/MiniCart.vue";
import OrderHistory from "@/components/products/OrderHistory.vue";

const productsStore = useProductsStore()
const searchTerm = ref('')
const scrollMode = defineModel('scrollMode')

function search() {
  if (searchTerm.value === "") {
    productsStore.clearSearch()
  } else {
    productsStore.setSearch(searchTerm.value)
  }
}

function categoryChanged() {
  productsStore.getCategory(productsStore.category)
}

function sortChanged() {
  productsStore.setSort(productsStore.sortOrder)
}
</script>

<template>
  <div class="filter">
    <label for="scroll-mode">Scroll Mode:</label>
    <select id="scroll-mode" v-model="scrollMode">
      <option value="pagination">Pagination</option>
      <option value="infinite">Infinite Scroll</option>
    </select>
    <label for="category">Category:</label>
    <select id="category" v-model="productsStore.category" @change="categoryChanged">
      <option value="">All</option>
      <option value="Beverages">Beverages</option>
      <option value="Condiments">Condiments</option>
      <option value="Oil">Oil</option>
      <option value="Jams, Preserves">Jams</option>
      <option value="Baked Goods & Mixes">Baked Goods & Mixes</option>
      <option value="Dried Fruit & Nuts">Dried Fruits & Nuts</option>
      <option value="Canned Fruit & Vegetables">Canned Fruit & Vegetables</option>
      <option value="Canned Meat">Canned Meat</option>
      <option value="Candy">Candy</option>
      <option value="Pasta">Pasta</option>
      <option value="Grains">Grains</option>
      <option value="Sauces">Sauces</option>
      <option value="Cereal">Cereal</option>
      <option value="Chips, Snacks">Chips, Snacks</option>
      <option value="Soups">Soups</option>
    </select>
    <label for="price">Price:</label>
    <select v-model="productsStore.sortOrder" @change="sortChanged" id="price">
      <option value="">Sort By</option>
      <option value="price_asc">Price ↑</option>
      <option value="price_desc">Price ↓</option>
    </select>
    <label for="name">Search Product:</label>
    <input v-model="searchTerm" placeholder="Produkt suchen..." class="search-input" id="name"/>
    <BaseButton @click="search">Search</BaseButton>
    <MiniCart/>
    <OrderHistory/>
  </div>
</template>

<style scoped>
.filter {
  flex: 1;
  background-color: #F2EAD3;
  padding: 1.5rem;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(52, 79, 31, 0.15);
  display: flex;
  flex-direction: column;
  gap: 0.8rem;
}

.filter label {
  font-weight: 600;
  color: #344F1F;
}

.filter select {
  padding: 0.3rem;
  border: 2px solid #344F1F;
  border-radius: 8px;
  background-color: #F9F5F0;
  color: #344F1F;
  font-weight: 500;
  transition: all 0.3s;
}

.filter select:hover {
  border-color: #F4991A;
}

.search-input {
  width: 100%;
  padding: 0.2rem;
  border-radius: 8px;
  border: 2px solid #344F1F;
  background-color: #F9F5F0;
  color: #344F1F;
}
</style>