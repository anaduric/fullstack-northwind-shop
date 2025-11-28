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
        <BaseTableHead>Quantity</BaseTableHead>
        <BaseTableHead>Total</BaseTableHead>
        <BaseTableHead>Action</BaseTableHead>
      </tr>
      </thead>
      <tbody>
      <tr v-for="item in cartStore.items" :key="item.id">
        <td>{{ item.product_name }}</td>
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
  padding: 1.5rem;
  background-color: #F2EAD3;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(52, 79, 31, 0.15);
}

td, th {
  padding: 0.6rem 0.5rem;
  text-align: left;
  font-size: 0.9rem;
}

input[type="number"] {
  width: 45px;
  padding: 0.2rem;
  border: 1px solid #344F1F;
  border-radius: 5px;
  text-align: center;
}

.total {
  font-weight: 700;
  text-align: right;
  color: #344F1F;
  margin-top: 1rem;
  font-size: 0.95rem;
}

.checkout {
  display: flex;
  justify-content: flex-end;
  margin-top: 0.5rem;
}

@media (max-width: 768px) {
  .cart-container {
    padding: 1rem;
    margin: 1rem;
  }

  td, th {
    padding: 0.45rem 0.3rem;
    font-size: 0.8rem;
  }

  input[type="number"] {
    width: 40px;
    padding: 0.15rem;
  }

  .total {
    font-size: 0.9rem;
    text-align: center;
  }

  .checkout {
    justify-content: center;
  }

  table {
    width: 100%;
    min-width: unset;
  }
}

@media (max-width: 480px) {
  td, th {
    font-size: 0.75rem;
    padding: 0.3rem 0.2rem;
  }

  input[type="number"] {
    width: 35px;
    padding: 0.1rem;
  }

  .total {
    font-size: 0.85rem;
  }
}
</style>