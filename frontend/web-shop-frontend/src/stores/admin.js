import {defineStore} from "pinia";
import {computed, ref} from "vue";
import {fetchOrders} from "@/api/northwind-api.js";
import {useProductsStore} from "@/stores/products.js";

export const useAdminStore = defineStore("admin", () => {
    const orders = ref("");
    const productStore = useProductsStore();
    const products = computed(() => productStore.products);
    const status = ref("idle");
    const isLoggedIn = ref(localStorage.getItem("isLoggedIn") === "true");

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

    async function loadOrdersForAdmin(){
        status.value = "loading";
        orders.value = await fetchOrders();
        status.value = "success";
    }

    async function loadProductsForAdmin(){
        status.value = "loading";
        await productStore.loadProducts();
        status.value = "success";
    }

    async function nextPage() {
        await productStore.nextPage();
    }

    async function prevPage() {
        await productStore.prevPage();
    }

    function getCurrentPage() {
        return productStore.getCurrentPage();
    }

    function getTotalPages() {
        return productStore.getTotalPages();
    }

    function hasNextPage() {
        return productStore.hasNextPage();
    }

    return {
        orders,
        status,
        products,
        productStore,
        isLoggedIn,
        login,
        logout,
        loadOrdersForAdmin,
        loadProductsForAdmin,
        nextPage,
        prevPage,
        getCurrentPage,
        getTotalPages,
        hasNextPage
    }
});