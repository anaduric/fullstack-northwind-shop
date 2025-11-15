import { defineStore } from "pinia";
import { ref } from "vue";

export const useCartStore = defineStore("cart", function() {
    const storedItems = localStorage.getItem("cartItems");
    const items = ref(storedItems ? JSON.parse(storedItems) : []);

    function saveToLocalStorage() {
        localStorage.setItem("cartItems", JSON.stringify(items.value));
    }

    function addToCart(product) {
        for (let i = 0; i < items.value.length; i++) {
            if (items.value[i].id === product.id) {
                items.value[i].quantity += 1;
                saveToLocalStorage();
                return;
            }
        }
        items.value.push({
            id: product.id,
            product_name: product.product_name,
            list_price: product.list_price,
            quantity: 1
        });
        saveToLocalStorage();
    }

    function updateQuantity(productId, quantity) {
        for (let i = 0; i < items.value.length; i++) {
            if (items.value[i].id === productId) {
                items.value[i].quantity = quantity;
                if (items.value[i].quantity <= 0) {
                    removeFromCart(productId);
                }
                saveToLocalStorage();
                return;
            }
        }
    }

    function removeFromCart(productId) {
        for (let i = 0; i < items.value.length; i++) {
            if (items.value[i].id === productId) {
                items.value.splice(i, 1);
                saveToLocalStorage();
                return;
            }
        }
    }

    function getTotalPrice() {
        let sum = 0;
        for (let i = 0; i < items.value.length; i++) {
            sum += items.value[i].list_price * items.value[i].quantity;
        }
        return sum;
    }

    return {
        items,
        addToCart,
        updateQuantity,
        removeFromCart,
        getTotalPrice,
    };
});