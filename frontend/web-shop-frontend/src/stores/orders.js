// noinspection JSConstantReassignment,JSUnresolvedReference

import { defineStore } from "pinia";
import { useCartStore } from "./cart";
import { useRouter } from "vue-router";
import { ref } from "vue";

export const useOrderStore = defineStore("order", () => {
    const cartStore = useCartStore();
    const router = useRouter();

    const ship_name = ref("");
    const ship_address = ref("");
    const ship_city = ref("");
    const ship_zip_postal_code = ref("");
    const payment_type = ref("");

    const ordersHistory = ref(JSON.parse(sessionStorage.getItem("ordersHistory") || "[]"));

    function saveHistory() {
        sessionStorage.setItem("ordersHistory", JSON.stringify(ordersHistory.value));
    }

    async function placeOrder() {
        if (!ship_name.value || !ship_address.value || !ship_city.value || !ship_zip_postal_code.value || !payment_type.value) {
            alert("Please fill all fields and select a payment method!");
            return;
        }

        const orderData = {
            order_date: new Date().toISOString().slice(0, 19).replace("T", " "),
            ship_name: ship_name.value,
            ship_address: ship_address.value,
            ship_city: ship_city.value,
            ship_zip_postal_code: ship_zip_postal_code.value,
            payment_type: payment_type.value
        };

        const res = await fetch("http://localhost:3000/orders", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(orderData)
        });

        const createdOrder = await res.json();

        for (const item of cartStore.items) {
            await fetch("http://localhost:3000/order-details", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    order_id: createdOrder.insertId,
                    product_id: item.id,
                    quantity: item.quantity,
                    unit_price: item.list_price
                })
            });
        }

        ordersHistory.value.push({
            orderId: createdOrder.insertId,
            items: [...cartStore.items],
            total: cartStore.getTotalPrice(),
            date: orderData.order_date
        });
        saveHistory();

        cartStore.items = [];
        alert("Order placed successfully!");
        await router.push("/products");
    }

    return {
        ship_name,
        ship_address,
        ship_city,
        ship_zip_postal_code,
        payment_type,
        ordersHistory,
        placeOrder
    };
});
