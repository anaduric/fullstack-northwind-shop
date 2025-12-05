<script setup>
import BaseTitle from "@/components/base/BaseTitle.vue";
import BaseHeaderText from "@/components/base/BaseHeaderText.vue";
import OrderHistory from "@/components/products/OrderHistory.vue";
import BaseButton from "@/components/base/BaseButton.vue";
import {useRouter} from "vue-router";
import {ref} from "vue";

const router = useRouter();
const showOrder = ref(false);

function toggleOrderHistory() {
  showOrder.value = !showOrder.value;
}
</script>

<template>
  <div class="img-container">
    <img src="../assets/img/order/orange.png" alt="Order placed">
  </div>
  <BaseTitle>We've received your order!</BaseTitle>
  <BaseHeaderText class="base-text">
    Thank you for shopping with Northwind! You'll find a summary of your recent purchase bellow!
    Please allow up to <b>2 business days</b> (excluding weekends and holidays) to process and ship your order!
  </BaseHeaderText>
  <div class="buttons">
    <BaseButton @click="toggleOrderHistory">See Orders</BaseButton>
    <BaseButton @click="router.push('/products')">Go Back</BaseButton>
  </div>
  <div class="order-history" v-if="showOrder">
    <OrderHistory class="order"/>
  </div>
</template>

<style scoped>
.base-text {
  color: #333333;
}

.img-container {
  display: flex;
  justify-content: center;
  margin-top: 3rem;
}

.img-container img {
  height: 200px;
  width: auto;
}

.order-history {
  display: flex;
  justify-content: center;
}

.order {
  background: transparent;
  box-shadow: none;
  width: 600px;
}

.buttons {
  display: flex;
  justify-content: center;
  margin-top: 1.5rem;
  gap: 1.5rem;
}
</style>