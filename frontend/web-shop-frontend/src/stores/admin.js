import { defineStore } from "pinia";
import { ref } from "vue";
import {fetchOrders, loginUser, logoutUser} from "@/api/northwind-api.js";
import { useProductsStore } from "@/stores/products.js";

export const useAdminStore = defineStore("admin", () => {
    const orders = ref([]);
    const products = ref([]);
    const status = ref("idle");
    const token = ref(localStorage.getItem("token") || "");
    const username = ref(localStorage.getItem("username") || "");
    const isLoggedIn = ref(!!token.value);

    const productsStore = useProductsStore();

    async function login(user, pass) {
        const response = await loginUser(user, pass);
        if (response && response.token) {
            token.value = response.token;
            username.value = response.username;
            isLoggedIn.value = true;

            localStorage.setItem("token", token.value);
            localStorage.setItem("username", username.value);

            return true;
        } else return false;

    }

    async function logout() {
        if (token.value) {
            const response = await logoutUser(token.value);
        }
        token.value = "";
        username.value = "";
        isLoggedIn.value = false;
        localStorage.removeItem("token");
        localStorage.removeItem("username");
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
        token,
        username,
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