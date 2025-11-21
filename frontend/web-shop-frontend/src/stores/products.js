import { defineStore } from "pinia";
import { fetchProducts } from "@/api/northwind-api.js";
import {ref} from "vue";

export const useProductsStore = defineStore("products", () => {
    const products = ref([]);
    const status = ref("idle");
    const limit = ref(10);
    const offset = ref(0);
    const total = ref(0);
    const category = ref("");
    const searchName = ref("");
    const sortOrder = ref("price_asc");

    async function loadProducts() {
        status.value = "loading";
        const response = await fetchProducts(limit.value, offset.value, category.value, searchName.value, sortOrder.value);
        products.value = response.items;
        total.value = response.total;
        status.value = "success";
    }

    async function nextPage() {
        if (offset.value + limit.value < total.value) {
            offset.value += limit.value;
            await loadProducts();
        }
    }

    async function prevPage() {
        if (offset.value > 0) {
            offset.value -= limit.value;
            await loadProducts();
        }
    }

    function getCurrentPage() {
        return Math.floor(offset.value / limit.value) + 1;
    }

    function getTotalPages() {
        return Math.ceil(total.value / limit.value);
    }

    async function getCategory(selectedCategory) {
        category.value = selectedCategory;
        offset.value = 0;
        await loadProducts();
    }

    async function setSearch(term) {
        searchName.value = term;
        offset.value = 0;
        await loadProducts();
    }

    async function setSort(order) {
        sortOrder.value = order;
        offset.value = 0;
        await loadProducts();
    }

    async function clearSearch() {
        searchName.value = "";
        offset.value = 0;
        await loadProducts();
    }

    function hasNextPage() {
        return offset.value + limit.value < total.value;
    }

    function getProductById(id) {
        for (let product of products.value) {
            if (product.id === id) {
                return product;
            }
        }
    }

    async function loadMoreProducts() {
        if (offset.value + limit.value >= total.value) return;
        offset.value += limit.value;
        status.value = "loading";
        const response = await fetchProducts(limit.value, offset.value, category.value, searchName.value, sortOrder.value);
        products.value = [...products.value, ...response.items];
        total.value = response.total;
        status.value = "success";
    }

    return {
        products,
        status,
        limit,
        offset,
        total,
        category,
        searchName,
        sortOrder,
        loadProducts,
        nextPage,
        prevPage,
        getCurrentPage,
        getTotalPages,
        getCategory,
        setSearch,
        setSort,
        clearSearch,
        hasNextPage,
        getProductById,
        loadMoreProducts
    };
});