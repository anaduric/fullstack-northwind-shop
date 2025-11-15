import { defineStore } from "pinia";
import { fetchEmployees } from "@/api/northwind-api.js";
import { ref } from "vue";

export const useEmployeesStore = defineStore("employees", () => {
    const employees = ref([]);
    const status = ref("idle");

    async function loadEmployees(){
        status.value = "loading";
        employees.value = await fetchEmployees();
        status.value = "success";
    }

    return {employees, status, loadEmployees}
});