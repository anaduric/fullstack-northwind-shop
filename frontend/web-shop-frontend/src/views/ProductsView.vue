<script setup lang="ts">
import {useProductsStore} from '@/stores/products'
import {useCartStore} from '@/stores/cart'
import {useOrderStore} from '@/stores/orders';
import {onMounted, onUnmounted} from 'vue'
import {ref} from "vue";
import {useRoute, useRouter} from "vue-router";
import BaseButton from '@/components/BaseButton.vue'
import BaseHeader from "@/components/BaseHeader.vue";
import BaseHeaderTitle from "@/components/BaseHeaderTitle.vue";
import BaseHeaderText from "@/components/BaseHeaderText.vue";
import BaseTable from "@/components/BaseTable.vue";
import BaseTableHead from "@/components/BaseTableHead.vue";
import BaseTableData from "@/components/BaseTableData.vue";

const productsStore = useProductsStore()
const cartStore = useCartStore();
const ordersStore = useOrderStore();
const route = useRoute();
const router = useRouter();
const searchTerm = ref('');
const scrollMode = ref('pagination');


function addProductToCart(product: string) {
  cartStore.addToCart(product);
}

function updateQuery() {
  const query: any = {}

  if (searchTerm.value.trim() !== "") query.name = searchTerm.value
  if (productsStore.sortOrder) query.sort = productsStore.sortOrder
  if (productsStore.category) query.category = productsStore.category

  router.replace({path: "/products", query})
}

function search() {
  if (searchTerm.value.trim() === "") {
    productsStore.clearSearch()
  } else {
    productsStore.setSearch(searchTerm.value)
  }
  updateQuery()
}

function sortChanged() {
  productsStore.setSort(productsStore.sortOrder)
  updateQuery()
}

function categoryChanged() {
  productsStore.getCategory(productsStore.category)
  updateQuery()
}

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
});

onMounted(() => {
  if (route.query.sort) productsStore.sortOrder = route.query.sort
  if (route.query.name) productsStore.setSearch(route.query.name)
  if (route.query.category) productsStore.category = route.query.category
  if (!route.query.name && !route.query.category) productsStore.loadProducts()
})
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
    <div class="filter">
      <label for="scroll-mode">Scroll Mode:</label>
      <select id="scroll-mode" v-model="scrollMode">
        <option value="pagination">Pagination</option>
        <option value="infinite">Infinite Scroll</option>
      </select>
      <label for="category">Category:</label>
      <select id="category" v-model="productsStore.category"
              @change="categoryChanged">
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
      <div class="mini-cart">
        <ul>
          <li v-for="item in cartStore.items" :key="item.id">
            {{ item.quantity }} x {{ item.product_name }}
          </li>
        </ul>
        <p>Total: ${{ Number(cartStore.getTotalPrice()).toFixed(2) }}</p>
        <BaseButton @click="$router.push('/cart')">Go to Cart</BaseButton>
      </div>
      <div class="history">
        <h4>Previous Orders:</h4>
        <ul v-if="ordersStore.ordersHistory.length > 0">
          <li v-for="order in ordersStore.ordersHistory" :key="order.orderId" class="history-item">
            <div class="history-summary">
              <span class="history-date">{{ new Date(order.date).toLocaleString() }}</span>
              <span class="history-total">${{ Number(order.total).toFixed(2) }}</span>
              <span class="history-items">{{ order.items.length }} items</span>
            </div>
            <ul class="history-sublist">
              <li v-for="item in order.items" :key="item.id" class="history-product">
                {{ item.quantity }} × {{ item.product_name }}
              </li>
            </ul>
          </li>
        </ul>
        <p v-else>No previous orders</p>
      </div>
    </div>
    <div class="products-table">
      <template v-if="productsStore.products.length > 0">
        <BaseTable>
          <thead>
          <tr>
            <BaseTableHead>Product</BaseTableHead>
            <BaseTableHead>Price</BaseTableHead>
            <BaseTableHead>Category</BaseTableHead>
            <BaseTableHead>Buy</BaseTableHead>
            <BaseTableHead>Details</BaseTableHead>
          </tr>
          </thead>
          <tbody>
          <tr v-for="product in productsStore.products" :key="product.id">
            <BaseTableData>{{ product.product_name }}</BaseTableData>
            <BaseTableData>${{ Number(product.list_price).toFixed(2) }}</BaseTableData>
            <BaseTableData>{{ product.category }}</BaseTableData>
            <BaseTableData class="icon-btn-cell">
              <img
                  src="https://img.icons8.com/?size=100&id=9671&format=png&color=000000"
                  alt="Add to Cart"
                  class="icon-btn"
                  @click="addProductToCart(product)"
              />
            </BaseTableData>
            <BaseTableData>
              <router-link :to="`/product-detail/${product.id}`">
                <img
                    src="https://img.icons8.com/?size=100&id=20406&format=png&color=000000"
                    alt="View Details"
                    class="icon-btn"
                />
              </router-link>
            </BaseTableData>
          </tr>
          </tbody>
        </BaseTable>
        <div class="pagination">
          <div v-if="scrollMode === 'pagination'" class="pagination">
            <BaseButton @click="productsStore.prevPage" :disabled="productsStore.offset === 0">Previous</BaseButton>
            <span>Page {{ productsStore.getCurrentPage() }} of {{ productsStore.getTotalPages() }}</span>
            <BaseButton @click="productsStore.nextPage" :disabled="!productsStore.hasNextPage()">Next</BaseButton>
          </div>
        </div>
      </template>
      <template v-else>
        <p class="no-products-message">
          No products found matching your search.
        </p>
      </template>
    </div>
    </div>
</template>

<style scoped>
.shop-container {
  display: flex;
  gap: 2rem;
  padding: 2rem;
  background-color: #F9F5F0;
  align-items: stretch;
  flex-wrap: wrap;
}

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

.search-input {
  width: 100%;
  padding: 0.2rem;
  border-radius: 8px;
  border: 2px solid #344F1F;
  background-color: #F9F5F0;
  color: #344F1F;
  transition: all 0.3s;
  box-sizing: border-box;
}

.search-input:focus {
  border-color: #F4991A;
  outline: none;
}

.products-table {
  flex: 2;
  background-color: #F2EAD3;
  padding: 1rem;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(52, 79, 31, 0.15);
  display: flex;
  flex-direction: column;
}

.pagination {
  margin-top: 1rem;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 1rem;
  font-weight: 600;
  color: #344F1F;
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

.loading {
  text-align: center;
  padding: 2rem;
  color: #344F1F;
}

.icon-btn-cell {
  text-align: left;
}

.icon-btn {
  width: 24px;
  height: 24px;
  cursor: pointer;
  transition: transform 0.2s, filter 0.2s;
}

.icon-btn:hover {
  transform: scale(1.2);
  filter: brightness(1.2);
}

.mini-cart {
  background-color: #F9F5F0;
  padding: 1rem;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(52, 79, 31, 0.15);
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.mini-cart p {
  font-size: 0.9rem;
  color: #344F1F;
  margin: 0;
}

.mini-cart ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

.mini-cart li {
  display: flex;
  justify-content: space-between;
  padding: 0.25rem 0;
  font-size: 0.9rem;
  color: #344F1F;
  transition: background 0.2s;
  border-radius: 4px;
}

.mini-cart li:hover {
  background-color: rgba(244, 153, 26, 0.2);
}

.history {
  background-color: #F9F5F0;
  padding: 1rem;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(52, 79, 31, 0.15);
  margin-top: 1rem;
  transition: all 0.3s ease;
}

.history h4 {
  color: #344F1F;
  font-weight: 700;
  margin-bottom: 0.5rem;
  border-bottom: 2px solid rgba(52, 79, 31, 0.2);
  padding-bottom: 0.3rem;
}

.history ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

.history-item {
  background-color: #F2EAD3;
  border-radius: 8px;
  padding: 0.6rem;
  margin-bottom: 0.6rem;
  box-shadow: 0 1px 4px rgba(52, 79, 31, 0.1);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.history-item:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 10px rgba(52, 79, 31, 0.2);
}

.history-summary {
  display: flex;
  justify-content: space-between;
  align-items: center;
  color: #344F1F;
  font-weight: 600;
}

.history-sublist {
  margin-top: 0.5rem;
  padding-left: 0.5rem;
}

.history-product {
  font-size: 0.85rem;
  color: #344F1F;
  opacity: 0.9;
  margin-left: 0.3rem;
}

.no-products-message {
  text-align: center;
  padding: 2rem;
  font-size: 1.2rem;
  color: #344F1F;
  font-weight: 600;
}
</style>

