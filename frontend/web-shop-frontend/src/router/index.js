import { createRouter, createWebHistory } from 'vue-router'
import { useAdminStore } from "@/stores/admin";
import ProductsView from "@/views/ProductsView.vue";
import HomeView from "@/views/HomeView.vue";
import AboutView from "@/views/AboutView.vue";
import LoginView from "@/views/LoginView.vue";
import CartView from "@/views/CartView.vue";
import CheckoutView from "@/views/CheckoutView.vue";
import AdminView from "@/views/admin/AdminView.vue";
import AdminOrdersView from "@/views/admin/AdminOrdersView.vue";
import AdminProductsView from "@/views/admin/AdminProductsView.vue";
import EditProductView from "@/views/admin/EditProductView.vue";
import AddProductView from "@/views/admin/AddProductView.vue";
import ProductDetailView from "@/views/ProductDetailView.vue";
import RegisterView from "@/views/RegisterView.vue";
import SuccessfulOrderView from "@/views/SuccessfulOrderView.vue";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {path: "/", component: HomeView},
    {path: "/products", component: ProductsView},
    {path: "/product-detail/:id", component: ProductDetailView},
    {path: "/about", component: AboutView},
    {path: "/login", component: LoginView},
    {path: "/register", component:RegisterView},
    {path: "/cart", component: CartView },
    {path: "/checkout", component: CheckoutView},
    {path: "/order", component: SuccessfulOrderView},
    {path: "/admin", component: AdminView, meta: {requiresAuth: true }},
    {path: "/admin/orders", component: AdminOrdersView, meta: {requiresAuth: true }},
    {path: "/admin/products", component: AdminProductsView, meta: {requiresAuth: true }},
    {path: "/admin/product-edit/:id", component: EditProductView, meta: {requiresAuth: true }},
    {path: "/admin/product-add", component: AddProductView, meta: {requiresAuth: true}}
  ],
});

router.beforeEach((to, from, next) => {
  const adminStore = useAdminStore();

  if (to.meta.requiresAuth && !adminStore.isLoggedIn) {
    next("/login");
  } else {
    next();
  }
});

export default router
