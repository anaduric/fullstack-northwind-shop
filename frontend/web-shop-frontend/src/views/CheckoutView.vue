<script setup>
import {useOrderStore} from "@/stores/orders";
import BaseButton from "@/components/base/BaseButton.vue";
import BaseFormContainer from "@/components/base/BaseFormContainer.vue";
import BaseForm from "@/components/base/BaseForm.vue";
import BaseFormTitle from "@/components/base/BaseFormTitle.vue";
import BaseFormLabel from "@/components/base/BaseFormLabel.vue";
import {useRouter} from "vue-router";
import {ref} from "vue";

const router = useRouter();
const orderStore = useOrderStore();
const errorMessage = ref("");

const paymentOptions = [
  {
    value: "PayPal",
    label: "PayPal",
    icon: "https://img.icons8.com/?size=100&id=24579&format=png&color=000000",
  },
  {
    value: "Card",
    label: "Card",
    icon: "https://img.icons8.com/?size=100&id=kuzF9jfzqSmJ&format=png&color=000000",
  },
  {
    value: "Invoice",
    label: "Invoice",
    icon: "https://img.icons8.com/?size=100&id=4256&format=png&color=000000",
  },
  {
    value: "Cash",
    label: "Cash",
    icon: "https://img.icons8.com/?size=100&id=wfyAcoQ8ExOv&format=png&color=000000",
  },
];

const submitOrder = async () => {
  const valid = await orderStore.checkCode();
  if (!valid && orderStore.discountCode) {
    alert("Invalid discount code");
    return;
  }

  const success = await orderStore.placeOrder();
  if (success) await router.push("/order");
  else errorMessage.value = "Something went wrong.";
};

async function applyDiscount() {
  const valid = await orderStore.checkCode();
  if (!valid && orderStore.discountCode) {
    alert("Invalid discount code");
  }
}
</script>

<template>
  <BaseFormContainer>
    <BaseFormTitle class="base-form-title">Checkout</BaseFormTitle>
    <BaseForm @submit.prevent="submitOrder">
      <BaseFormLabel for="ship_name">Full Name</BaseFormLabel>
      <input id="ship_name" v-model="orderStore.ship_name" placeholder="Enter your full name" required/>
      <BaseFormLabel for="ship_address">Address</BaseFormLabel>
      <input id="ship_address" v-model="orderStore.ship_address" placeholder="Enter your address" required/>
      <BaseFormLabel for="ship_city">City</BaseFormLabel>
      <input id="ship_city" v-model="orderStore.ship_city" placeholder="Enter your city" required/>
      <BaseFormLabel for="ship_zip_postal_code">ZIP / Postal Code</BaseFormLabel>
      <input id="ship_zip_postal_code" v-model="orderStore.ship_zip_postal_code"
             placeholder="Enter your ZIP / Postal Code" required/>
      <BaseFormLabel>Payment Method</BaseFormLabel>
      <div class="payment-container">
        <div v-for="option in paymentOptions" :key="option.value" class="payment-item"
             :class="{ selected: orderStore.payment_type === option.value }"
             @click="orderStore.payment_type = option.value"
        >
          <img :src="option.icon" :alt="option.label"/>
          <span>{{ option.label }}</span>
        </div>
      </div>
      <BaseFormLabel for="discount">Discount Code</BaseFormLabel>
      <div>
        <input id="discount" v-model="orderStore.discountCode" placeholder="Enter discount code">
        <BaseButton @click.prevent="applyDiscount" class="apply-button">Apply</BaseButton>
      </div>
      <div v-if="orderStore.discountPercent > 0"> Code applied: <b>{{
          orderStore.discountCode
        }}</b> ({{ orderStore.discountPercent }}% off)
      </div>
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

.payment-container {
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
}

.payment-item {
  border: 2px solid #ccc;
  border-radius: 10px;
  padding: 0.7rem;
  text-align: center;
  width: 110px;
  cursor: pointer;
  transition: 0.2s;
  background: #fafafa;
}

.payment-item img {
  width: 45px;
  height: 45px;
}

.payment-item.selected {
  border-color: #344F1F;
  background: #e7f7e0;
  transform: scale(1.05);
}

.payment-item span {
  display: block;
  margin-top: 0.3rem;
  font-size: 0.9rem;
}

.apply-button {
  margin-top: 1rem;
}

@media (max-width: 768px) {
  input {
    padding: 0.6rem;
    font-size: 0.9rem;
  }

  .payment-container {
    display: flex;
    justify-content: center;
  }
}

@media (max-width: 480px) {
  input {
    padding: 0.5rem;
    font-size: 0.85rem;
  }

  .base-form-title {
    font-size: 1.3rem;
    margin-bottom: 0.8rem;
  }
}
</style>