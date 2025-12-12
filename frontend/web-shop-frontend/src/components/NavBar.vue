<script setup>
import {useCartStore} from '@/stores/cart.js'
import {useAdminStore} from "@/stores/admin.js";
import {useRouter} from 'vue-router';
import BaseNavBar from "@/components/base/BaseNavBar.vue";

const router = useRouter();
const cartStore = useCartStore();
const adminStore = useAdminStore();

function handleLogout() {
  adminStore.logout();
  router.push('/');
}
</script>

<template>
  <BaseNavBar>
    <RouterLink to="/" class="nav-item">
      <img src="https://img.icons8.com/?size=100&id=73&format=png&color=ffffff" alt="Home"/>
      <span>Home</span>
    </RouterLink>
    <RouterLink to="/about" class="nav-item">
      <img src="https://img.icons8.com/?size=100&id=3439&format=png&color=ffffff" alt="About"/>
      <span>About</span>
    </RouterLink>
    <RouterLink to="/products" class="nav-item">
      <img src="https://img.icons8.com/?size=100&id=7621&format=png&color=ffffff" alt="Products"/>
      <span>Products</span>
    </RouterLink>
    <RouterLink to="/cart" class="nav-item cart-link">
      <div class="icon-container">
        <img src="https://img.icons8.com/?size=100&id=9671&format=png&color=ffffff" alt="Cart"/>
        <span v-if="cartStore.items.length > 0" class="cart-badge">
          {{ cartStore.items.length }}
        </span>
      </div>
      <span>Cart</span>
    </RouterLink>
    <div class="nav-item" :class="{ disabled: !adminStore.isLoggedIn }"
         @click="adminStore.isLoggedIn && router.push('/admin')">
      <img :src="adminStore.isLoggedIn
                  ? 'https://img.icons8.com/?size=100&id=11360&format=png&color=ffffff'
                  : 'https://img.icons8.com/?size=100&id=11360&format=png&color=aaaaaa'"
           alt="Admin"/>
      <span>Admin</span>
    </div>
    <RouterLink v-if="!adminStore.isLoggedIn" to="/login" class="nav-item">
      <img src="https://img.icons8.com/?size=100&id=26218&format=png&color=ffffff" alt="Login"/>
      <span>Login</span>
    </RouterLink>
    <div v-else class="nav-item" @click="handleLogout">
      <img src="https://img.icons8.com/?size=100&id=24336&format=png&color=ffffff" alt="Logout"/>
      <span>Logout</span>
    </div>
    <RouterLink to="/register" class="nav-item">
      <img src="https://img.icons8.com/?size=100&id=6XpZZ9oYEIN9&format=png&color=ffffff" alt="Register" />
      <span>Register</span>
    </RouterLink>
  </BaseNavBar>
</template>

<style scoped>
.nav-item {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  text-decoration: none;
  color: #F9F5F0;
  font-weight: 200;
  transition: color 0.3s, transform 0.2s;
  position: relative;
}

.nav-item img {
  width: 22px;
  height: 22px;
}

.nav-item:hover {
  color: #FFD86A;
  transform: scale(1.05);
}

.nav-item.disabled {
  opacity: 0.5;
  pointer-events: none;
}

.icon-container {
  position: relative;
  display: flex;
  align-items: center;
}

.cart-badge {
  position: absolute;
  top: -6px;
  right: -8px;
  background-color: #F4991A;
  color: #F9F5F0;
  font-size: 0.7rem;
  font-weight: 600;
  border-radius: 50%;
  width: 18px;
  height: 18px;
  display: flex;
  align-items: center;
  justify-content: center;
}

@media (max-width: 940px) {
  .nav-item {
    display: none;
    width: 100%;
    justify-content: center;
    padding: 0.5rem 0;
  }

  .navbar.open .nav-item {
    display: flex;
  }
}
</style>
