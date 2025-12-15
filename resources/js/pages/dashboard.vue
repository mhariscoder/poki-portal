<script setup>
import store from '@/store'
import AnalyticsTransactions from '@/views/dashboard/AnalyticsTransactions.vue'
import { onMounted } from 'vue'

const authStore = store.useAuthStore()
const dashboardStore = store.useDashboardStore()
const data = computed(() => dashboardStore.data)

const formatKey = key => {
  return key.replace(/_/g, ' ').replace(/\b\w/g, char => char.toUpperCase())
}

onMounted(async () => {

})

// 👉 Images
</script>

<template>
  <!-- <VRow> -->
  <!-- 👉 Congratulations -->
  <!--
    <VCol
    cols="12"
    md="8"
    >
    <AnalyticsCongratulations />
    </VCol> 
  -->

  <!--
    <VCol
    cols="12"
    sm="4"
    >
    <VRow>

    <VCol
    cols="12"
    md="6"
    >
    <CardStatisticsVertical
    v-bind="{
    title: 'Profit',
    image: chart,
    stats: '$12,628',
    change: 72.80,
    }"
    />
    </VCol>


    <VCol
    cols="12"
    md="6"
    >
    <CardStatisticsVertical
    v-bind="{
    title: 'Sales',
    image: wallet,
    stats: '$4,679',
    change: 28.42,
    }"
    />
    </VCol>
    </VRow>
    </VCol> 
  -->

  <!-- 👉 Total Revenue -->
  <!--
    <VCol
    cols="12"
    md="8"
    order="2"
    order-md="1"
    >
    <AnalyticsTotalRevenue />
    </VCol> 
  -->

  <!--
    <VCol
    cols="12"
    sm="8"
    md="4"
    order="1"
    order-md="2"
    >
    <VRow>
    <VCol
    cols="12"
    sm="6"
    >
    <CardStatisticsVertical
    v-bind=" {
    title: 'Payments',
    image: paypal,
    stats: '$2,468',
    change: -14.82,
    }"
    />
    </VCol>
    <VCol
    cols="12"
    sm="6"
    >
    <CardStatisticsVertical
    v-bind="{
    title: 'Transactions',
    image: card,
    stats: '$14,857',
    change: 28.14,
    }"
    />
    </VCol>
    </VRow>

    <VRow>
    <VCol
    cols="12"
    sm="12"
    >
    <AnalyticsProfitReport />
    </VCol>
    </VRow>
    </VCol> 
  -->

  <!-- 👉 Order Statistics -->
  <!--
    <VCol
    cols="12"
    md="4"
    sm="6"
    order="3"
    >
    <AnalyticsOrderStatistics />
    </VCol> 
  -->

  <!-- 👉 Tabs chart -->
  <!--
    <VCol
    cols="12"
    md="4"
    sm="6"
    order="3"
    >
    <AnalyticsFinanceTabs />
    </VCol>
    </VRow> 
  -->

</template>
