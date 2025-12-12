<script setup>
import {useOrderStore} from '@/stores/orders';

const ordersStore = useOrderStore();

function formatDate(dateStr) {
  return new Date(dateStr).toLocaleString();
}
</script>

<template>
  <div class="history">
    <h4>Previous Orders:</h4>
    <ul v-if="ordersStore.ordersHistory && ordersStore.ordersHistory.length > 0">
      <li v-for="order in ordersStore.ordersHistory" :key="order.orderId" class="history-item">
        <div class="history-summary">
          <span class="history-date">{{ formatDate(order.date) }}</span>
          <span class="history-total">
      ${{ (order.total * (1 - (order.discount_percent || 0) / 100)).toFixed(2) }}
    </span>
          <span v-if="order.discount_percent > 0" class="history-discount">
      -{{ order.discount_percent }}%
    </span>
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
</template>

<style scoped>
.history {
  background-color: #F9F5F0;
  padding: 1rem;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(52, 79, 31, 0.15);
  margin-top: 1rem;
}

.history h4 {
  color: #344F1F;
  font-weight: 700;
  margin-bottom: 0.5rem;
  border-bottom: 2px solid rgba(52, 79, 31, 0.2);
}

.history-item {
  background-color: #F2EAD3;
  border-radius: 8px;
  padding: 0.6rem;
  margin-bottom: 0.6rem;
  box-shadow: 0 1px 4px rgba(52, 79, 31, 0.1);
  list-style: none;
}

.history-sublist {
  list-style: none;
  padding-left: 0;
  margin: 0;
}

.history-summary {
  display: flex;
  justify-content: space-between;
  font-weight: 600;
  color: #344F1F;
}

.history-product {
  font-size: 0.85rem;
  color: #344F1F;
  opacity: 0.9;
  margin-left: 0.3rem;
}
</style>