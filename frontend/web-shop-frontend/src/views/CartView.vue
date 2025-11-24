<script setup lang="ts">
import { useCartStore } from '@/stores/cart';
import BaseButton from "@/components/base/BaseButton.vue";
import {useRouter} from "vue-router";
import BaseHeaderTitle from "@/components/base/BaseHeaderTitle.vue";
import BaseTable from "@/components/base/BaseTable.vue";
import BaseTableHead from "@/components/base/BaseTableHead.vue";

const cartStore = useCartStore();
const router = useRouter();

function removeFromCart(id: number) {
  cartStore.removeFromCart(id);
}

function updateQuantity(id: number, quantity: number) {
  if (quantity < 1) quantity = 1;
  cartStore.updateQuantity(id, quantity);
}
</script>

<template>
  <div class="cart-container">
    <BaseHeaderTitle>Your Cart</BaseHeaderTitle>
    <BaseTable v-if="cartStore.items.length > 0">
      <thead>
      <tr>
        <BaseTableHead>Product</BaseTableHead>
        <BaseTableHead>Price</BaseTableHead>
        <BaseTableHead>Quantity</BaseTableHead>
        <BaseTableHead>Total</BaseTableHead>
        <BaseTableHead>Action</BaseTableHead>
      </tr>
      </thead>
      <tbody>
      <tr v-for="item in cartStore.items" :key="item.id">
        <td>{{ item.product_name }}</td>
        <td>${{ Number(item.list_price).toFixed(2) }}</td>
        <td>
          <input type="number" v-model.number="item.quantity" @change="updateQuantity(item.id, item.quantity)" min="1"/>
        </td>
        <td>${{ (Number(item.list_price) * item.quantity).toFixed(2) }}</td>
        <td>
          <BaseButton @click="removeFromCart(item.id)">Remove</BaseButton>
        </td>
      </tr>
      </tbody>
    </BaseTable>
    <p v-else>Your cart is empty!</p>
    <p class="total" v-if="cartStore.items.length > 0">
      Total Price: ${{ cartStore.getTotalPrice().toFixed(2) }}
    </p>
    <div class="checkout" v-if="cartStore.items.length > 0">
      <BaseButton @click="router.push('/checkout')">Check out</BaseButton>
    </div>
  </div>
</template>

<style scoped>
.cart-container {
  max-width: 900px;
  margin: 2rem auto;
  padding: 2rem;
  background-color: #F2EAD3;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(52, 79, 31, 0.15);
}

td {
  padding: 1rem;
  border-bottom: 1px solid #E0D9C5;
  text-align: left;
}

input[type="number"] {
  width: 60px;
  padding: 0.3rem;
  border: 1px solid #344F1F;
  border-radius: 6px;
  text-align: center;
}

.total {
  font-weight: 700;
  text-align: right;
  color: #344F1F;
  margin-top: 1rem;
}

.checkout {
  display: flex;
  justify-content: flex-end;
  margin-top: 0.5rem;
}
</style>