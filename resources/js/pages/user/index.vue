<script setup>
import store from '@/store'
import { defineAsyncComponent, defineProps, onMounted, ref } from 'vue'

const props = defineProps(['t-head', 't-data'])
const companyStore = store.useCompanyStore()

const AsyncVCardTitle = defineAsyncComponent(() => import('@/components/VCardTitle.vue'))
const AsyncDemoSimpleTableBasics = defineAsyncComponent(() => import('@/views/pages/tables/DemoSimpleTableBasics.vue'))
const AsyncPaginate = defineAsyncComponent(() => import('@/components/Paginate.vue'))

const title = 'User'

const tHead = [
  'No.', 'Name', 'Email', 'Address', 'Mobile', 'Residence', 'Created At', 'Action',
]

const addUrl = '/user/create'
const tData = ref([])
const from = ref(0)
const currentPageUrl = ref(null)
const currentSearch = ref('')

const init = async (url = false, payload) => {
  await companyStore.userindex(url, payload)

  tData.value = await companyStore.data.map((item, index) => ({
    id: item?.id,
    name: item?.name,
    email: item?.email,
    address: item?.address,
    mobile: item?.mobile,
    created_at: item?.created_at,
  }))

  from.value = companyStore.datainfo?.from
}

const paginate = async url => {
  currentPageUrl.value = await url
  await init(currentPageUrl.value, { search: currentSearch.value })
}

const remove = id => {
  if (confirm("Press a button!")) {
    apartmentStore.destroy({ id: id })
      .then(async () => {
        await init(currentPageUrl.value)
      })
      .catch(() => {})
      .finally(() => {
        if(apartmentStore.data.length === 0) init()
      })
  }
}

const search = async value => {
  currentSearch.value = value
  await init(false, { search: currentSearch.value })
}

onMounted(async () => {
  await init()
})
</script>

<template>
  <VRow>
    <VCol cols="12">
      <VCard>
        <AsyncVCardTitle
          :title="title"
          :add-url="addUrl"
        />
        <AsyncDemoSimpleTableBasics
          :t-head="tHead"
          :t-data="tData"
          :from="from"
          @remove="remove"
          @search="search"
        />
        <AsyncPaginate
          v-if="tData?.length > 0"
          :links="companyStore.datainfo?.links"
          @paginate="paginate"
        />
      </VCard>
    </VCol>
  </VRow>
</template>
