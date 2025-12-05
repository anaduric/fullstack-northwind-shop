<script setup>
import BaseForm from "@/components/base/BaseForm.vue";
import BaseFormLabel from "@/components/base/BaseFormLabel.vue";
import BaseButton from "@/components/base/BaseButton.vue";
import BaseHeaderTitle from "@/components/base/BaseHeaderTitle.vue";
import BaseFormContainer from "@/components/base/BaseFormContainer.vue";
import {ref} from "vue";
import {useRouter} from "vue-router";
import {useAdminStore} from "@/stores/admin.js";

const router = useRouter();
const adminStore = useAdminStore();

const productName = ref("");
const listPrice = ref(0);
const category = ref("");

async function handleSubmit(e) {
  e.preventDefault();

  const formData = {
    product_name: productName.value,
    list_price: listPrice.value,
    category: category.value
  }

  const headers = {
    "Content-Type": "application/json",
    "Authorization": `Bearer ${adminStore.token}`
  };

  await fetch(`http://localhost:3000/products/`, {
    method: "POST",
    headers,
    body: JSON.stringify(formData)
  });

  await router.push(`/admin/products`);
}
</script>

<template>
  <BaseFormContainer>
    <BaseHeaderTitle class="base-header-title">Add Product</BaseHeaderTitle>
    <BaseForm @submit="handleSubmit($event)">
      <BaseFormLabel>Category:</BaseFormLabel>
      <select id="category" v-model="category">
        <option value="Beverages">Beverages</option>
        <option value="Condiments">Condiments</option>
        <option value="Oil">Oil</option>
        <option value="Jams, Preserves">Jams</option>
        <option value="Baked Goods & Mixes">Baked Goods & Mixes</option>
        <option value="Dried Fruit & Nuts">Dried Fruits & Nuts</option>
        <option value="Canned Fruit & Vegetables">Canned Fruit & Vegetables</option>
        <option value="Canned Meat">Canned Meat</option>
        <option value="Candy">Candy</option>
        <option value="Pasta">Pasta</option>
        <option value="Grains">Grains</option>
        <option value="Sauces">Sauces</option>
        <option value="Cereal">Cereal</option>
        <option value="Chips, Snacks">Chips, Snacks</option>
        <option value="Soups">Soups</option>
      </select>
      <BaseFormLabel for="name">Product Name:</BaseFormLabel>
      <input type="text" id="name" v-model="productName"/>
      <BaseFormLabel for="list-price">List Price:</BaseFormLabel>
      <input type="number" id="list-price" v-model="listPrice"/>
      <BaseButton type="submit">Add</BaseButton>
    </BaseForm>
  </BaseFormContainer>
</template>

<style scoped>
.base-header-title {
  text-align: center;
}

input {
  padding: 0.8rem;
  border: 1px solid #344F1F;
  border-radius: 6px;
  font-size: 1rem;
}

select {
  padding: 1rem;
  border: 2px solid #344F1F;
  border-radius: 8px;
  background-color: #F9F5F0;
  color: #344F1F;
  font-weight: 500;
  transition: all 0.3s;
}

select:hover {
  border-color: #F4991A;
}

@media (max-width: 768px) {
  input,
  select {
    width: 100%;
    font-size: 1rem;
    padding: 0.8rem;
  }

  BaseFormContainer {
    padding: 1rem;
  }
}

@media (min-width: 769px) and (max-width: 1024px) {
  input,
  select {
    width: 90%;
    font-size: 1.05rem;
  }

  BaseFormContainer {
    padding: 1.5rem;
  }
}

@media (min-width: 1025px) {
  BaseFormContainer {
    max-width: 600px;
    margin: 0 auto;
    padding: 2rem;
  }

  input,
  select {
    width: 100%;
    font-size: 1.1rem;
    padding: 1rem;
  }
}
</style>