import api from "@/api/api";
import { defineStore } from "pinia";
import { ref } from "vue";

export const useTypingStore = defineStore("typing", () => {
    const isGetSummaryLoading = ref(false);
    const isGetTypingByIDLoading = ref(false);
    const isCreateTypingLoading = ref(false);

    const isChartLineLoading = ref(false);
    const isChartBarLoading = ref(false);
    const isTableLoading = ref(false);

    const tableTypingData = ref([]);
    const lineChartData = ref([]);
    const barChartData = ref([]);

    const pagination = ref({
        table: {
            page: 1,
            hasMore: true
        }
    });

    const aTypingData = ref([]);
    const summaryTypingData = ref([]);

    const getAllTyping = async ({
        target,
        page = 1,
        perPage = 5,
        loadMore = false,
        reset = false,
        mode = 'all',
        sortBy = "createdAt"
    } = {}) => {

        try {
            // loading 
            if (target === "table") {
                isTableLoading.value = true;
            }
            else if (target === "line") {
                isChartLineLoading.value = true;
            }
            else if (target === "bar") {
                isChartBarLoading.value = true;
            }
            // Reset page
            if (reset && target === "table") {
                pagination.value.table.page = 1;
            }

            const res = await api.get("/typing-test", {
                params: {
                    sortBy,
                    sortDir: "desc",
                    _page: page,
                    _per_page: perPage,
                    mode: mode !== 'all' ? mode : undefined
                }
            });

            const items = res.data?.data?.items || [];
            const meta = res.data?.data?.meta || {};

            // Store to correct target
            if (target === "table") {
                if (loadMore) {
                    tableTypingData.value.push(...items);
                } else {
                    tableTypingData.value = items;
                }

                pagination.value.table.hasMore =
                    meta.hasNextPage === true;
            }

            if (target === "line") {
                lineChartData.value = items;
            }

            if (target === "bar") {
                if (loadMore) {
                    barChartData.value.push(...items);
                } else {
                    barChartData.value = items;
                }
            }

            return meta;

        } finally {
            isChartBarLoading.value = false;
            isChartLineLoading.value = false;
            isTableLoading.value = false;
        }
    };

    // load more typing data
    const loadMoreTpying = async (mode = 'all') => {
        const nextPage = pagination.value.table.page + 1;

        if (!pagination.value.table.hasMore) return;

        const meta = await getAllTyping({
            target: "table",
            page: nextPage,
            perPage: 5,
            loadMore: true,
            mode
        });

        if (meta?.hasNextPage) {
            pagination.value.table.page = nextPage;
        }
    };

    // create typing test
    const createTyping = async (payload) => {
        try {
            const res = await api.post(`/typing-test`, payload);
            console.log(res.data);
        }
        catch (err) {
            console.log("Typing Create Err : ", err);
        }
    }

    const getSummary = async () => {
        try {
            isGetSummaryLoading.value = false;
            const res = await api.get('/typing-test/summary');
            summaryTypingData.value = res.data.data;
        } catch (err) {
            console.log(err);
        } finally {
            isGetSummaryLoading.value = true;
        }

    }

    const getTypingByID = async (id) => {
        try {
            isGetTypingByIDLoading.value = true;
            const res = await api.get(`/typing-test/${id}`);
            aTypingData.value = res.data.data;
        }
        catch (err) {
            console.log(err)
        }
        finally {
            isGetTypingByIDLoading.value = false;
        }
    }

    return {
        isChartBarLoading,
        isChartLineLoading,
        isTableLoading,
        tableTypingData,
        lineChartData,
        barChartData,
        isGetSummaryLoading,
        summaryTypingData,
        aTypingData,
        isGetTypingByIDLoading,
        isCreateTypingLoading,
        pagination,
        getAllTyping,
        getSummary,
        getTypingByID,
        loadMoreTpying,
        createTyping
    }
});