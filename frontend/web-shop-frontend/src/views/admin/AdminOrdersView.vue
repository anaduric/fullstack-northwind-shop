<script setup lang="ts">
import {useAdminStore} from "@/stores/admin";
import {ref, onMounted} from "vue";
import BaseHeaderTitle from "@/components/base/BaseHeaderTitle.vue";
import BaseHeader from "@/components/base/BaseHeader.vue";
import BaseHeaderText from "@/components/base/BaseHeaderText.vue";
import BaseTableContainer from "@/components/base/BaseTableContainer.vue";
import BaseTable from "@/components/base/BaseTable.vue";
import BaseTableHead from "@/components/base/BaseTableHead.vue";
import BaseTableData from "@/components/base/BaseTableData.vue";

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
  <BaseTableContainer>
    <BaseTable>
      <thead>
      <tr>
        <BaseTableHead>Order Date</BaseTableHead>
        <BaseTableHead>Ship Name</BaseTableHead>
        <BaseTableHead>Ship Address</BaseTableHead>
        <BaseTableHead>City</BaseTableHead>
        <BaseTableHead>ZIP / Postal Code</BaseTableHead>
      </tr>
      </thead>
      <tbody>
      <tr v-for="order in getSortedOrders()" :key="order.id">
        <BaseTableData>{{ order.order_date }}</BaseTableData>
        <BaseTableData>{{ order.ship_name }}</BaseTableData>
        <BaseTableData>{{ order.ship_address }}</BaseTableData>
        <BaseTableData>{{ order.ship_city }}</BaseTableData>
        <BaseTableData>{{ order.ship_zip_postal_code }}</BaseTableData>
      </tr>
      </tbody>
    </BaseTable>
  </BaseTableContainer>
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
</style>