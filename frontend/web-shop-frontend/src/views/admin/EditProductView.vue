<script setup>
import {useProductsStore} from '@/stores/products'
import {useAdminStore} from '@/stores/admin'
import {onMounted, ref} from "vue";
import {useRoute, useRouter} from "vue-router";
import BaseFormTitle from "@/components/base/BaseFormTitle.vue";
import BaseFormContainer from "@/components/base/BaseFormContainer.vue";
import BaseForm from "@/components/base/BaseForm.vue";
import BaseFormLabel from "@/components/base/BaseFormLabel.vue";
import BaseButton from "@/components/base/BaseButton.vue";

const route = useRoute();
const router = useRouter();
const productStore = useProductsStore();
const adminStore = useAdminStore();

const productName = ref("");
const productPrice = ref(0);
const productCategory = ref("");
const id = typeof route.params.id === "string" ? parseInt(route.params.id) : route.params.id;

onMounted(async () => {
  await productStore.loadProducts();

  const product = productStore.getProductById(id);

  if (product) {
    productName.value = product.product_name;
    productPrice.value = product.list_price;
    productCategory.value = product.category;
  }
});

async function handleSubmit(event) {
  event.preventDefault();

  const headers = { "Content-Type": "application/json" };

  if (adminStore.isLoggedIn) {
    const credentials = btoa("root:DeinSicheresPasswort");
    headers["Authorization"] = `Basic ${credentials}`;
  }

  await fetch(`http://localhost:3000/products/${id}`, {
    method: "PUT",
    headers,
    body: JSON.stringify({
      product_name: productName.value,
      list_price: Number(productPrice.value),
      category: productCategory.value
    })
  });

  await productStore.loadProducts();
  await router.push(`/admin/products`);
}
</script>

<template>
  <BaseFormContainer>
    <BaseFormTitle>Edit Product</BaseFormTitle>
    <BaseForm @submit="handleSubmit($event)">
      <BaseFormLabel for="category">Category</BaseFormLabel>
      <select v-model="productCategory" id="category">
        <option value="">All</option>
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
      <input v-model="productName" id="name" type="text">
      <BaseFormLabel for="price">Product Price:</BaseFormLabel>
      <input v-model="productPrice" id="price" type="number"/>
      <BaseButton type="submit">Save</BaseButton>
    </BaseForm>
  </BaseFormContainer>
</template>

<style scoped>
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
</style>