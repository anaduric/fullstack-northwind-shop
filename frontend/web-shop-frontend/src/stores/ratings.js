import { defineStore } from "pinia";
import { fetchRatings, addRating } from "@/api/northwind-api.js";
import { ref } from "vue";

export const useRatingsStore = defineStore("ratings", () => {
    const ratings = ref([]);
    const average = ref({ avgRating: 0, count: 0 });
    const status = ref("idle");

    async function loadRatings(productId) {
        status.value = "loading";
        const data = await fetchRatings(productId);
        ratings.value = data.ratings;
        average.value = data.average || { avgRating: 0, count: 0 };
        status.value = "success";
    }

    async function submitRating(productId, rating) {
        const data = await addRating(productId, rating);
        ratings.value = data.ratings;
        average.value = data.average || { avgRating: 0, count: 0 };
    }

    return {
        ratings,
        average,
        status,
        loadRatings,
        submitRating
    };
});
