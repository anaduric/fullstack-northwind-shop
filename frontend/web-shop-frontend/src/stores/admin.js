import { defineStore } from "pinia";
import { ref } from "vue";
import { fetchOrders } from "@/api/northwind-api.js";
import { useProductsStore } from "@/stores/products.js";

export const useAdminStore = defineStore("admin", () => {
    const orders = ref([]);
    const products = ref([]);
    const status = ref("idle");
    const isLoggedIn = ref(localStorage.getItem("isLoggedIn") === "true");

    const productsStore = useProductsStore();

    function login(username, password) {
        if(username === "root" && password === "DeinSicheresPasswort") {
            isLoggedIn.value = true;
            localStorage.setItem("isLoggedIn", "true");
            return true;
        }
        return false;
    }

    function logout() {
        isLoggedIn.value = false;
        localStorage.removeItem("isLoggedIn");
    }

    async function loadOrders() {
        status.value = "loading";
        orders.value = await fetchOrders();
        status.value = "success";
    }

    async function loadProductsForAdmin() {
        status.value = "loading";

        const backupCategory = productsStore.category;
        const backupSearch = productsStore.searchName;
        const backupSort = productsStore.sortOrder;
        const backupOffset = productsStore.offset;

        productsStore.category = "";
        productsStore.searchName = "";
        productsStore.sortOrder = "price_asc";
        productsStore.offset = 0;

        await productsStore.loadProducts();
        products.value = [...productsStore.products];

        productsStore.category = backupCategory;
        productsStore.searchName = backupSearch;
        productsStore.sortOrder = backupSort;
        productsStore.offset = backupOffset;

        status.value = "success";
    }

    async function nextPage() {
        await productsStore.nextPage();
        products.value = [...productsStore.products];
    }

    async function prevPage() {
        await productsStore.prevPage();
        products.value = [...productsStore.products];
    }

    function getCurrentPage() {
        return productsStore.getCurrentPage();
    }

    function getTotalPages() {
        return productsStore.getTotalPages();
    }

    function hasNextPage() {
        return productsStore.hasNextPage();
    }

    return {
        orders,
        products,
        status,
        isLoggedIn,
        login,
        logout,
        loadOrders,
        loadProductsForAdmin,
        nextPage,
        prevPage,
        getCurrentPage,
        getTotalPages,
        hasNextPage,
    }
});