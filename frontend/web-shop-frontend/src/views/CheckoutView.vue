<script setup lang="ts">
import { useOrderStore } from "@/stores/orders";
import BaseButton from "@/components/base/BaseButton.vue";
import BaseFormContainer from "@/components/base/BaseFormContainer.vue";
import BaseForm from "@/components/base/BaseForm.vue";
import BaseFormTitle from "@/components/base/BaseFormTitle.vue";
import BaseFormLabel from "@/components/base/BaseFormLabel.vue";
const orderStore = useOrderStore();
</script>

<template>
  <BaseFormContainer>
    <BaseFormTitle class="base-form-title">Checkout</BaseFormTitle>
    <BaseForm @submit.prevent="orderStore.placeOrder">
      <BaseFormLabel for="ship_name">Full Name</BaseFormLabel>
      <input id="ship_name" v-model="orderStore.ship_name" placeholder="Enter your full name" required />
      <BaseFormLabel for="ship_address">Address</BaseFormLabel>
      <input id="ship_address" v-model="orderStore.ship_address" placeholder="Enter your address" required />
      <BaseFormLabel for="ship_city">City</BaseFormLabel>
      <input id="ship_city" v-model="orderStore.ship_city" placeholder="Enter your city" required />
      <BaseFormLabel for="ship_zip_postal_code">ZIP / Postal Code</BaseFormLabel>
      <input id="ship_zip_postal_code" v-model="orderStore.ship_zip_postal_code" placeholder="Enter your ZIP / Postal Code" required />
      <BaseButton type="submit">Place Order</BaseButton>
    </BaseForm>
  </BaseFormContainer>
</template>

<style scoped>
input {
  padding: 0.8rem;
  border: 1px solid #344F1F;
  border-radius: 6px;
  font-size: 1rem;
  width: 100%;
  box-sizing: border-box;
}

BaseButton {
  padding: 0.5rem 1rem;
  font-size: 1rem;
  width: 100%;
  margin-top: 0.5rem;
}

@media (max-width: 768px) {
  input {
    padding: 0.6rem;
    font-size: 0.9rem;
  }
  BaseButton {
    padding: 0.45rem 0.9rem;
    font-size: 0.9rem;
  }
}

@media (max-width: 480px) {
  input {
    padding: 0.5rem;
    font-size: 0.85rem;
  }
  BaseButton {
    padding: 0.4rem 0.8rem;
    font-size: 0.85rem;
  }
  .base-form-title {
    font-size: 1.3rem;
    margin-bottom: 0.8rem;
  }
}
</style>