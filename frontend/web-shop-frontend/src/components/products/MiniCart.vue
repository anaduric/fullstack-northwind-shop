<script setup>
import {useCartStore} from "@/stores/cart";
import BaseButton from "@/components/base/BaseButton.vue";
import {useRouter} from "vue-router";

const cartStore = useCartStore();
const router = useRouter();
</script>

<template>
  <div class="mini-cart">
    <ul>
      <li v-for="item in cartStore.items" :key="item.id">
        {{ item.quantity }} x {{ item.product_name }}
      </li>
    </ul>
    <p>Total: ${{ Number(cartStore.getTotalPrice()).toFixed(2) }}</p>
    <BaseButton @click="router.push('/cart')">Go to Cart</BaseButton>
  </div>
</template>

<style scoped>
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
</style>