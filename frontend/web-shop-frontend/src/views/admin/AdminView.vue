<script setup lang="ts">
import BaseTitle from "@/components/base/BaseTitle.vue";
import BaseButton from "@/components/base/BaseButton.vue";
import BaseText from "@/components/base/BaseText.vue";
import { useRouter } from "vue-router";

const router = useRouter();
</script>

<template>
  <div class="image-container">
    <div class="image-wrapper">
      <img src="@/assets/img/admin/orders.jpg" alt="Orders" class="top"/>
      <div class="overlay">
        <BaseTitle>Orders</BaseTitle>
        <BaseText>
          See all your orders<br>
          Track, manage, and fulfill with ease
        </BaseText>
        <BaseButton @click="router.push('/admin/orders')">See Orders</BaseButton>
      </div>
    </div>
    <div class="image-wrapper">
      <img src="@/assets/img/admin/products.jpg" alt="Products" class="bottom"/>
      <div class="overlay">
        <BaseTitle>Products</BaseTitle>
        <BaseText>
          Manage your products<br>
          Update and organize your catalog
        </BaseText>
        <BaseButton @click="router.push('/admin/products')">See Products</BaseButton>
      </div>
    </div>
  </div>
</template>

<style scoped>
.image-container {
  display: flex;
  flex-direction: column;
  width: 100%;
  height: calc(100vh - 80px);
}

.image-wrapper {
  position: relative;
  flex: 1;
  width: 100%;
  overflow: hidden;
}

.image-wrapper img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: grayscale(100%) brightness(0.8);
  transition: all 0.6s ease;
  transform: scale(1);
}

.image-wrapper:hover img {
  filter: grayscale(0%) brightness(0.6);
  transform: scale(1.05);
}

.overlay {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  color: white;
  display: flex;
  flex-direction: column;
  text-align: center;
}

.top, .bottom {
  object-position: center;
}
</style>