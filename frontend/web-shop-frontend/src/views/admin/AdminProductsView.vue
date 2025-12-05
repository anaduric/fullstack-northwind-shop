<script setup>
import {useAdminStore} from '@/stores/admin';
import BaseHeaderTitle from "@/components/base/BaseHeaderTitle.vue";
import BaseHeader from "@/components/base/BaseHeader.vue";
import BaseHeaderText from "@/components/base/BaseHeaderText.vue";
import {ref, onMounted} from "vue";
import BaseButton from "@/components/base/BaseButton.vue";
import {useRouter} from "vue-router";

const adminStore = useAdminStore();
const router = useRouter();

const showDeleteConfirm = ref(false);
const productToDelete = ref(null);

async function deleteProduct(id) {
  const headers = {
    "Content-Type": "application/json",
    "Authorization": `Bearer ${adminStore.token}`
  };

  await fetch(`http://localhost:3000/products/${id}`, {
    method: "DELETE",
    headers
  });

  await adminStore.loadProductsForAdmin();
}

function confirmDelete(product) {
  productToDelete.value = product;
  showDeleteConfirm.value = true;
}

function cancelDelete() {
  productToDelete.value = null;
  showDeleteConfirm.value = false;
}

onMounted(adminStore.loadProductsForAdmin)
</script>

<template>
  <BaseHeader>
    <BaseHeaderTitle>Products</BaseHeaderTitle>
    <BaseHeaderText>
      Keep your product catalog up to date.<br> Add new items, make changes, or remove products anytime.
    </BaseHeaderText>
    <BaseButton @click="router.push('/admin/product-add')" class="base-button">Add Product</BaseButton>
  </BaseHeader>
  <div v-if="adminStore.products.length > 0" class="cards-wrapper">
    <div class="cards-container">
      <div v-for="product in adminStore.products" :key="product.id" class="product-card">
        <div class="card-content">
          <h3 class="product-name">{{ product.product_name }}</h3>
          <p class="product-price">${{ Number(product.list_price).toFixed(2) }}</p>
          <p class="product-category">{{ product.category }}</p>
        </div>
        <div class="card-actions">
          <img src="https://img.icons8.com/?size=100&id=6697&format=png&color=000000"
               alt="Edit" class="icon-btn"
               @click="router.push(`/admin/product-edit/${product.id}`)"
          />
          <img src="https://img.icons8.com/?size=100&id=47258&format=png&color=000000"
               alt="Delete" class="icon-btn"
               @click="confirmDelete(product)"
          />
        </div>
      </div>
    </div>
    <div class="pagination">
      <BaseButton @click="adminStore.prevPage" :disabled="adminStore.getCurrentPage() === 1">
        Previous
      </BaseButton>
      <span>
        Page {{ adminStore.getCurrentPage() }} of {{ adminStore.getTotalPages() }}
      </span>
      <BaseButton @click="adminStore.nextPage" :disabled="!adminStore.hasNextPage()">
        Next
      </BaseButton>
    </div>
  </div>
  <div v-else>
    Loading products...
  </div>
  <div v-if="showDeleteConfirm" class="delete-modal">
    <p>Are you sure you want to delete this product?</p>
    <div class="modal-actions">
      <BaseButton @click="deleteProduct(productToDelete.id)">Yes</BaseButton>
      <BaseButton @click="cancelDelete">No</BaseButton>
    </div>
  </div>
</template>

<style scoped>
.cards-wrapper {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.cards-container {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 400px));
  justify-content: center;
  margin: 2rem 2rem 0 2rem;
  gap: 1rem;
}

.product-card {
  background-color: #F9F5F0;
  border: 1px solid #ddd;
  border-radius: 12px;
  padding: 1rem;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.card-content {
  margin-bottom: 1rem;
}

.product-name {
  font-weight: 600;
  color: #344F1F;
  margin-bottom: 0.5rem;
}

.product-price {
  font-weight: 500;
  margin-bottom: 0.5rem;
}

.product-category {
  font-size: 0.9rem;
  color: #666;
}

.card-actions {
  display: flex;
  gap: 0.5rem;
}

.icon-btn {
  width: 24px;
  height: 24px;
  cursor: pointer;
  transition: transform 0.2s, filter 0.2s;
}

.icon-btn:hover {
  transform: scale(1.2);
  filter: brightness(1.2);
}

.pagination {
  margin: 1rem;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 1rem;
  font-weight: 600;
  color: #344F1F;
}

.base-button {
  margin-top: 1.2rem;
}

.delete-modal {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
}

.delete-modal p {
  background-color: #fff;
  padding: 1.5rem 2rem;
  border-radius: 8px;
  font-weight: 600;
  color: #344F1F;
}

.modal-actions {
  margin-top: 1rem;
  display: flex;
  gap: 1rem;
  justify-content: center;
}

@media (max-width: 600px) {
  .cards-container {
    grid-template-columns: 1fr;
  }
}
</style>