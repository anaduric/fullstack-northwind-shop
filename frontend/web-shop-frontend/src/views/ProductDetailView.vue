<script setup>
import {useProductsStore} from '@/stores/products';
import {useRatingsStore} from '@/stores/ratings';
import {onMounted, ref} from "vue";
import {useRoute} from "vue-router";
import BaseButton from "@/components/base/BaseButton.vue";
import BaseHeader from "@/components/base/BaseHeader.vue";
import BaseHeaderTitle from "@/components/base/BaseHeaderTitle.vue";
import BaseHeaderText from "@/components/base/BaseHeaderText.vue";

const route = useRoute();
const productsStore = useProductsStore();
const ratingsStore = useRatingsStore();

const product = ref(null);
const newRating = ref(0);

function getProduct(id) {
  for (let product of productsStore.products) {
    if (product.id === Number(id)) return product;
  }
}

async function submit() {
  if (newRating.value < 1 || newRating.value > 5) return;
  await ratingsStore.submitRating(product.value.id, newRating.value);
  newRating.value = 0;
}

onMounted(async () => {
  if (productsStore.products.length === 0) {
    await productsStore.loadProducts();
  }

  const id = Number(route.params.id);
  product.value = productsStore.getProductById(id);

  if (product.value) {
    await ratingsStore.loadRatings(product.value.id);
  }
});
</script>

<template>
  <BaseHeader>
    <BaseHeaderTitle>Product Detail</BaseHeaderTitle>
    <BaseHeaderText>
      Explore all the details of this product, including category, pricing, and quantity.
      Submit your own rating to share your experience.
    </BaseHeaderText>
  </BaseHeader>
  <div v-if="productsStore.status === 'success'" class="product-detail-container">
    <h1 class="product-title">{{ getProduct(route.params.id).product_name }}</h1>
    <div class="product-info">
      <p><strong>Category:</strong> {{ getProduct(route.params.id).category }}</p>
      <p><strong>Product Code:</strong> {{ getProduct(route.params.id).product_code || "-" }}</p>
      <p><strong>Quantity per Unit:</strong> {{ getProduct(route.params.id).quantity_per_unit || "-" }}</p>
      <p><strong>Price:</strong> €{{ Number(getProduct(route.params.id).list_price).toFixed(2) }}</p>
    </div>
    <div class="average-rating">
      <strong>Average Rating:</strong>
      <span class="stars">
        <span v-for="n in 5" :key="n" class="star"
              :class="{ filled: n <= Math.round(ratingsStore.average?.avgRating || 0) }">★</span>
      </span>
      <span class="rating-number">
        ({{ ratingsStore.average?.avgRating ? Number(ratingsStore.average.avgRating).toFixed(1) : 0 }} / 5)
      </span>
    </div>
    <div class="submit-rating">
      <strong>Rate this product:</strong>
      <span class="stars">
        <span v-for="n in 5" :key="n" class="star" :class="{ filled: n <= newRating }" @click="newRating = n">★</span>
      </span>
      <BaseButton @click="submit" :disabled="newRating === 0">Submit</BaseButton>
    </div>
  </div>
  <div v-else class="loading">Loading...</div>
</template>

<style scoped>
.product-detail-container {
  max-width: 600px;
  margin: 2rem auto;
  padding: 2rem;
  display: flex;
  flex-direction: column;
  gap: 2rem;
  background-color: #F2EAD3;
  border-radius: 12px;
  box-shadow: 0 4px 15px rgba(52, 79, 31, 0.15);
}

.product-title {
  text-align: center;
  font-size: 2rem;
  color: #344F1F;
}

.product-info p {
  text-align: center;
  margin: 0.5rem 0;
  font-size: 1rem;
  color: #344F1F;
}

.average-rating, .submit-rating {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  justify-content: center;
  font-size: 1.1rem;
  background-color: #F9F5F0;
  padding: 0.5rem 1rem;
  border-radius: 12px;
  box-shadow: 0 2px 6px rgba(52, 79, 31, 0.15);
  flex-wrap: nowrap;
  white-space: nowrap;
}

.stars {
  display: flex;
  gap: 0.1rem;
}

.star {
  font-size: 1.6rem;
  color: #ccc;
  cursor: pointer;
  transition: transform 0.2s, color 0.2s;
}

.star.filled {
  color: #F4991A;
}

.star:hover {
  transform: scale(1.2);
}

.submit-rating BaseButton {
  margin-left: 0.8rem;
  padding: 0.25rem 0.7rem;
  font-size: 0.95rem;
}

.submit-rating BaseButton:disabled {
  background-color: #ccc;
  cursor: not-allowed;
}

.rating-number {
  font-size: 1rem;
  color: #344F1F;
}

.loading {
  text-align: center;
  padding: 2rem;
  font-size: 1.2rem;
  color: #344F1F;
}

@media (max-width: 768px) {
  .product-detail-container {
    margin: 1rem;
    padding: 1rem;
    gap: 1rem;
  }

  .product-title {
    font-size: 1.5rem;
  }

  .product-info p {
    font-size: 0.9rem;
    margin: 0.4rem 0;
  }

  .average-rating, .submit-rating {
    flex-wrap: wrap;
    justify-content: center;
    font-size: 1rem;
    gap: 0.3rem;
    padding: 0.4rem 0.8rem;
  }

  .stars {
    gap: 0.05rem;
  }

  .star {
    font-size: 1.3rem;
  }

  .submit-rating BaseButton {
    margin-left: 0;
    margin-top: 0.3rem;
    padding: 0.25rem 0.6rem;
    font-size: 0.85rem;
  }

  .rating-number {
    font-size: 0.9rem;
  }
}

@media (max-width: 480px) {
  .product-detail-container {
    padding: 0.8rem;
    gap: 0.8rem;
  }

  .product-title {
    font-size: 1.3rem;
  }

  .product-info p {
    font-size: 0.85rem;
  }

  .average-rating, .submit-rating {
    font-size: 0.9rem;
    padding: 0.3rem 0.6rem;
  }

  .star {
    font-size: 1.1rem;
  }

  .submit-rating BaseButton {
    padding: 0.2rem 0.5rem;
    font-size: 0.8rem;
  }

  .rating-number {
    font-size: 0.85rem;
  }
}
</style>