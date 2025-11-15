<script setup>
import {useAdminStore} from '@/stores/admin';
import BaseHeaderTitle from "@/components/BaseHeaderTitle.vue";
import BaseHeader from "@/components/BaseHeader.vue";
import BaseHeaderText from "@/components/BaseHeaderText.vue";
import {onMounted} from "vue";
import BaseButton from "@/components/BaseButton.vue";
import BaseTableContainer from "@/components/BaseTableContainer.vue";
import BaseTableData from "@/components/BaseTableData.vue";
import BaseTable from "@/components/BaseTable.vue";
import BaseTableHead from "@/components/BaseTableHead.vue";
import {useRouter} from "vue-router";

const adminStore = useAdminStore();
const router = useRouter();

async function deleteProduct(id) {
  if(!confirm("Are you sure you want to delete this product?")) return;

  const headers = { "Content-Type": "application/json" };

  if (adminStore.isLoggedIn) {
    const credentials = btoa("root:DeinSicheresPasswort");
    headers["Authorization"] = `Basic ${credentials}`;
  }

  await fetch(`http://localhost:3000/products/${id}`, {
    method: "DELETE",
    headers
  });

  await adminStore.loadProductsForAdmin();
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
  <div v-if="adminStore.products.length > 0">
    <BaseTableContainer>
      <BaseTable>
        <thead>
        <tr>
          <BaseTableHead>Product</BaseTableHead>
          <BaseTableHead>Price</BaseTableHead>
          <BaseTableHead>Category</BaseTableHead>
          <BaseTableHead>Edit</BaseTableHead>
          <BaseTableHead>Delete</BaseTableHead>
        </tr>
        </thead>
        <tbody>
        <tr
            v-for="product in adminStore.products"
            :key="product.id"
        >
          <BaseTableData>{{ product.product_name }}</BaseTableData>
          <BaseTableData>${{ Number(product.list_price).toFixed(2) }}</BaseTableData>
          <BaseTableData>{{ product.category }}</BaseTableData>
          <BaseTableData class="icon-btn-cell">
            <img
                src="https://img.icons8.com/?size=100&id=6697&format=png&color=000000"
                alt="Edit"
                class="icon-btn"
                @click="router.push(`/admin/product-edit/${product.id}`)"
            />
          </BaseTableData>
          <BaseTableData class="icon-btn-cell">
            <img
                src="https://img.icons8.com/?size=100&id=47258&format=png&color=000000"
                alt="Delete"
                class="icon-btn"
                @click="deleteProduct(product.id)"
            />
          </BaseTableData>
        </tr>
        </tbody>
      </BaseTable>
      <div class="pagination">
        <BaseButton @click="adminStore.prevPage" :disabled="adminStore.getCurrentPage() === 1">
          Previous
        </BaseButton>
        <span>
          Page {{ adminStore.getCurrentPage() }} of {{ adminStore.getTotalPages() }}
        </span>
        <BaseButton
            @click="adminStore.nextPage"
            :disabled="!adminStore.hasNextPage()">
          Next
        </BaseButton>
      </div>
    </BaseTableContainer>
  </div>
  <div v-else>
    Loading products...
  </div>
</template>

<style scoped>
.pagination {
  margin-top: 1rem;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 1rem;
  font-weight: 600;
  color: #344F1F;
}

.icon-btn-cell {
  text-align: left;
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

.base-button {
  margin-top: 1.2rem;
}
</style>