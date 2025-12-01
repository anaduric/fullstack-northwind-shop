<script setup lang="ts">
import {useCartStore} from '@/stores/cart';
import BaseButton from "@/components/base/BaseButton.vue";
import {useRouter} from "vue-router";
import BaseHeaderTitle from "@/components/base/BaseHeaderTitle.vue";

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
    <div v-if="cartStore.items.length > 0" class="cart-list">
      <div v-for="item in cartStore.items" :key="item.id" class="cart-card">
        <div class="cart-header">
          <span class="cart-product">{{ item.product_name }}</span>
          <span class="cart-total">${{ (Number(item.list_price) * item.quantity).toFixed(2) }}</span>
        </div>
        <div class="cart-details">
          <div class="cart-detail">
            <span><b>Price:</b> ${{ Number(item.list_price).toFixed(2) }}</span>
          </div>
          <div class="cart-detail">
            <span><b>Quantity: </b></span>
            <input type="number" v-model.number="item.quantity" @change="updateQuantity(item.id, item.quantity)"
                   min="1"
            />
          </div>
          <div class="cart-detail">
            <span><b>Remove: </b></span>
            <img src="https://img.icons8.com/?size=100&id=46&format=png&color=000000"
                 alt="Remove"
                 class="remove-icon"
                 @click="removeFromCart(item.id)"/>
          </div>
        </div>
      </div>
    </div>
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

.cart-list {
  margin-top: 1rem;
}

.cart-card {
  background-color: #F9F5F0;
  border-radius: 12px;
  padding: 1rem;
  margin-bottom: 1rem;
  box-shadow: 0 2px 8px rgba(52, 79, 31, 0.15);
}

.cart-header {
  display: flex;
  justify-content: space-between;
  font-weight: 600;
  color: #344F1F;
  margin-bottom: 0.5rem;
}

.cart-product {
  font-size: 1rem;
}

.cart-total {
  font-weight: 700;
}

.cart-details {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  align-items: center;
}

.cart-detail {
  font-size: 0.85rem;
  color: #344F1F;
  opacity: 0.9;
  display: flex;
  align-items: center;
  gap: 0.3rem;
}

input[type="number"] {
  width: 45px;
  padding: 0.2rem;
  border: 1px solid #344F1F;
  border-radius: 5px;
  text-align: center;
}

.remove-icon {
  width: 24px;
  height: 24px;
  cursor: pointer;
  transition: transform 0.2s;
}

.remove-icon:hover {
  transform: scale(1.2);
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

@media (max-width: 480px) {
  .cart-details {
    flex-direction: column;
    align-items: flex-start;
  }
}
</style>
