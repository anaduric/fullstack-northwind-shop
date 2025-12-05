<script setup lang="ts">
import {useAdminStore} from "@/stores/admin";
import {ref, onMounted} from "vue";
import BaseHeaderTitle from "@/components/base/BaseHeaderTitle.vue";
import BaseHeader from "@/components/base/BaseHeader.vue";
import BaseHeaderText from "@/components/base/BaseHeaderText.vue";

const adminStore = useAdminStore();
const sortOrder = ref("asc");

onMounted(adminStore.loadOrders)

function getSortedOrders() {
  if (!adminStore.orders) return [];

  return [...adminStore.orders].sort((a, b) => {
    const dateA = new Date(a.order_date).getTime();
    const dateB = new Date(b.order_date).getTime();
    return sortOrder.value === "asc" ? dateA - dateB : dateB - dateA;
  });
}
</script>

<template>
  <BaseHeader>
    <BaseHeaderTitle>Orders</BaseHeaderTitle>
    <BaseHeaderText>
      View all orders with shipping information, including the order date, recipient name, address, city, and ZIP/postal
      code.
    </BaseHeaderText>
  </BaseHeader>
  <div class="filter">
    <label for="sort">Sort by Order Date:</label>
    <select id="sort" v-model="sortOrder">
      <option value="asc">Oldest → Newest</option>
      <option value="desc">Newest → Oldest</option>
    </select>
  </div>
  <div class="orders-container">
    <div v-for="order in getSortedOrders()" :key="order.id" class="order-card">
      <div><span class="label">Order Date:</span> {{ order.order_date }}</div>
      <div><span class="label">Ship Name:</span> {{ order.ship_name }}</div>
      <div><span class="label">Ship Address:</span> {{ order.ship_address }}</div>
      <div><span class="label">City:</span> {{ order.ship_city }}</div>
      <div><span class="label">ZIP / Postal Code:</span> {{ order.ship_zip_postal_code }}</div>
    </div>
  </div>
</template>

<style scoped>
.filter {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  margin-top: 1rem;
}

.filter label {
  font-weight: 600;
  color: #344F1F;
}

.filter select {
  padding: 0.5rem;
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

.orders-container {
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 1rem;
  max-width: 800px;
  margin: 2rem auto;
}

.order-card {
  background-color: #F2EAD3;
  text-align: center;
  border-radius: 12px;
  padding: 1rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
}

.order-card .label {
  font-weight: 600;
  color: #344F1F;
  margin-right: 0.5rem;
}

@media (max-width: 768px) {
  .orders-container {
    padding: 0 1rem;
  }
}
</style>