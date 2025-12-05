<script setup lang="ts">
import BaseButton from '@/components/base/BaseButton.vue'
import {useRouter} from 'vue-router'
import BaseTitle from "@/components/base/BaseTitle.vue";
import BaseText from "@/components/base/BaseText.vue";

const router = useRouter();

const goToAboutPage = () => {
  router.push('/about')
}
</script>

<template>
  <div class="home-page">
    <video autoplay muted loop playsinline class="background-video">
      <source src="../assets/video/background-video.mp4" type="video/mp4"/>
      Your browser does not support the video tag.
    </video>
    <div class="overlay">
      <BaseTitle class="overlay-title">Northwind</BaseTitle>
      <BaseText class="overlay-text">
        Discover our curated selection of products from Northwind.
        From beverages to baked goods, everything is carefully chosen for quality and variety.
        Find exactly what you need for your kitchen and enjoy competitive prices.
      </BaseText>
      <BaseButton class="overlay-button" @click="goToAboutPage">Start</BaseButton>
    </div>
  </div>
</template>

<style scoped>
.home-page {
  position: relative;
  height: 100vh;
  width: 100%;
  overflow: hidden;
  display: flex;
  justify-content: center;
  align-items: center;
  text-align: center;
  color: #F9F5F0;
  padding: 0 1rem;
  box-sizing: border-box;
}

.background-video {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  z-index: -1;
  filter: brightness(0.5);
}

.overlay {
  z-index: 1;
  max-width: 700px;
  padding: 1rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

@media (max-width: 768px) {
  .overlay {
    max-width: 90%;
    padding: 0.8rem;
  }

  .overlay-title {
    font-size: 2rem;
  }

  .overlay-text {
    font-size: 0.95rem;
  }

  .overlay-button {
    margin-top: -2rem;
    padding: 0.5rem 1rem;
    font-size: 0.9rem;
  }
}

@media (max-width: 480px) {
  .home-page {
    justify-content: center;
    align-items: center;
    padding: 0 1rem;
    height: 100vh;
  }

  .overlay {
    max-width: 95%;
    padding: 0.6rem;
  }

  .overlay-title {
    font-size: 1.5rem;
  }

  .overlay-text {
    font-size: 0.85rem;
  }

  .overlay-button {
    padding: 0.4rem 0.8rem;
    font-size: 0.85rem;
  }
}
</style>