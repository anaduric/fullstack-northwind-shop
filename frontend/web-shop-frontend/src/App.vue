<script setup>
import { useRoute } from 'vue-router'
import BaseNavBar from "@/components/base/BaseNavBar.vue";

const route = useRoute();
</script>

<template>
  <BaseNavBar v-if="route.path !== '/'"></BaseNavBar>
  <RouterView></RouterView>
</template>

<style scoped>
</style>
