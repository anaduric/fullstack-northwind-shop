<script setup>
import { useProductsStore } from "@/stores/products";
import { useCartStore } from "@/stores/cart";
import BaseTable from "@/components/base/BaseTable.vue";
import BaseTableHead from "@/components/base/BaseTableHead.vue";
import BaseTableData from "@/components/base/BaseTableData.vue";
import ProductsPagination from "@/components/products/ProductsPagination.vue";

const productsStore = useProductsStore();
const cartStore = useCartStore();

function addProductToCart(product) {
  cartStore.addToCart(product);
}
</script>

<template>
  <div class="products-table">
    <template v-if="productsStore.products.length > 0">
      <BaseTable>
        <thead>
        <tr>
          <BaseTableHead>Product</BaseTableHead>
          <BaseTableHead>Price</BaseTableHead>
          <BaseTableHead>Category</BaseTableHead>
          <BaseTableHead>Buy</BaseTableHead>
          <BaseTableHead>Details</BaseTableHead>
        </tr>
        </thead>
        <tbody>
        <tr v-for="product in productsStore.products" :key="product.id">
          <BaseTableData>{{ product.product_name }}</BaseTableData>
          <BaseTableData>${{ Number(product.list_price).toFixed(2) }}</BaseTableData>
          <BaseTableData>{{ product.category }}</BaseTableData>
          <BaseTableData class="icon-btn-cell">
            <img
                src="https://img.icons8.com/?size=100&id=9671&format=png&color=000000"
                alt="Add to Cart"
                class="icon-btn"
                @click="addProductToCart(product)"
            />
          </BaseTableData>
          <BaseTableData>
            <router-link :to="`/product-detail/${product.id}`">
              <img
                  src="https://img.icons8.com/?size=100&id=20406&format=png&color=000000"
                  alt="View Details"
                  class="icon-btn"
              />
            </router-link>
          </BaseTableData>
        </tr>
        </tbody>
      </BaseTable>
      <ProductsPagination />
    </template>
    <p v-else class="no-products-message">
      No products found matching your search.
    </p>
  </div>
</template>

<style scoped>
.products-table {
  flex: 2;
  background-color: #F2EAD3;
  padding: 1rem;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(52, 79, 31, 0.15);
  display: flex;
  flex-direction: column;
  width: 100%;
  max-width: 100%;
  overflow-x: auto;
}

.products-table table {
  min-width: 600px;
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

.no-products-message {
  text-align: center;
  padding: 2rem;
  font-size: 1.2rem;
  color: #344F1F;
  font-weight: 600;
}

@media (max-width: 768px) {

  .products-table {
    padding: 0.5rem;
    overflow-x: hidden;
  }

  .products-table table {
    width: 100%;
    min-width: unset;
  }

  .products-table th,
  .products-table td {
    padding: 0.3rem 0.4rem;
    font-size: 0.85rem;
  }

  .icon-btn {
    width: 18px;
    height: 18px;
  }

  td:nth-child(3) {
    max-width: 80px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
}

@media (max-width: 480px) {
  .products-table th,
  .products-table td {
    font-size: 0.8rem;
    padding: 0.25rem;
  }

  .icon-btn {
    width: 16px;
    height: 16px;
  }

  td:nth-child(3) {
    max-width: 70px;
  }
}
</style>