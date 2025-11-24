<script setup lang="ts">
import BaseTitle from "@/components/base/BaseTitle.vue";
import BaseButton from "@/components/base/BaseButton.vue";
import BaseText from "@/components/base/BaseText.vue";
import {useRouter} from "vue-router";

const router = useRouter();
</script>

<template>
  <div class="image-container">
    <div class="image-wrapper">
      <img src="@/assets/img/admin/orders.jpg" alt="Orders" class="left"/>
      <div class="overlay">
        <BaseTitle>Orders</BaseTitle>
        <BaseText>See all your orders<br>
          Track, manage, and fulfill with ease
        </BaseText>
        <BaseButton @click="router.push('/admin/orders')">See Orders</BaseButton>
      </div>
    </div>
    <div class="image-wrapper right">
      <img src="@/assets/img/admin/products.jpg" alt="Products" class="right"/>
      <div class="overlay">
        <BaseTitle>Products</BaseTitle>
        <BaseText>Manage your products<br>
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
  width: 100vw;
  height: 100vh;
  overflow: hidden;
}

.image-wrapper {
  position: relative;
  flex: 1;
}

.image-wrapper img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: grayscale(100%) brightness(0.5);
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

.left {
  object-position: 50% 10%;
}

.right {
  object-position: 50% 30%;
}
</style>
