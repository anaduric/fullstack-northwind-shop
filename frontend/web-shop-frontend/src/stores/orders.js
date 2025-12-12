// noinspection JSConstantReassignment,JSUnresolvedReference

import {defineStore} from "pinia";
import {useCartStore} from "./cart";
import {ref} from "vue";
import {validateDiscountCode} from "@/api/northwind-api.js";

export const useOrderStore = defineStore("order", () => {
    const cartStore = useCartStore();

    const ship_name = ref("");
    const ship_address = ref("");
    const ship_city = ref("");
    const ship_zip_postal_code = ref("");
    const payment_type = ref("");
    const discountCode = ref("");
    const discountPercent = ref(0);

    const ordersHistory = ref(JSON.parse(sessionStorage.getItem("ordersHistory") || "[]"));

    function saveHistory() {
        sessionStorage.setItem("ordersHistory", JSON.stringify(ordersHistory.value));
    }

    async function placeOrder() {
        try {
            const orderData = {
                order_date: new Date().toISOString().slice(0, 19).replace("T", " "),
                ship_name: ship_name.value,
                ship_address: ship_address.value,
                ship_city: ship_city.value,
                ship_zip_postal_code: ship_zip_postal_code.value,
                payment_type: payment_type.value,
                discount_code: discountCode.value,
                discount_percent: discountPercent.value
            };

            const res = await fetch("http://localhost:3000/orders", {
                method: "POST",
                headers: {"Content-Type": "application/json"},
                body: JSON.stringify(orderData)
            });

            const createdOrder = await res.json();

            for (const item of cartStore.items) {
                await fetch("http://localhost:3000/order-details", {
                    method: "POST",
                    headers: {"Content-Type": "application/json"},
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
                date: orderData.order_date,
                discount_percent: discountPercent.value,
                discountCode: discountCode.value
            });
            saveHistory();

            cartStore.items = [];

            return true;
        } catch (e) {
            console.error(e);
            return false;
        }
    }

    const checkCode = async () => {
        const res = await validateDiscountCode(discountCode.value);

        if (res.error) {
            discountPercent.value = 0;
            return false;
        }

        discountPercent.value = res.discount_percent;
        return true;
    };

    return {
        ship_name,
        ship_address,
        ship_city,
        ship_zip_postal_code,
        payment_type,
        discountCode,
        discountPercent,
        ordersHistory,
        placeOrder,
        checkCode
    };
});
