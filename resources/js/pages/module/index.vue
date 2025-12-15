<script setup>
import store from '@/store'
import { defineAsyncComponent, defineProps, onMounted, ref } from 'vue'

const props = defineProps(['t-head', 't-data'])
const router = useRouter()
const moduleStore = store.useModuleStore()
const authStore = store.useAuthStore()
const AsyncVCardTitle = defineAsyncComponent(() => import('@/components/VCardTitle.vue'))
const AsyncDemoSimpleTableBasics = defineAsyncComponent(() => import('@/views/pages/tables/DemoSimpleTableBasics.vue'))
const AsyncPaginate = defineAsyncComponent(() => import('@/components/Paginate.vue'))

const title = 'Module'

const tHead = [
  'No.', 'Name', 'Description', 'Created At', 'Action',
]

const addUrl = '/module/create'
const tData = ref([])
const from = ref(0)
const currentPageUrl = ref(null)
const currentSearch = ref('')

const actions = [
  
]

const init = async (url = false, payload) => {
  await moduleStore.index(url, payload)

  tData.value = await moduleStore.data.map((item, index) => ({
    id: item?.id,
    name: item?.name,
    description: item?.description,
    created_at: item?.created_at,
  }))

  from.value = moduleStore.datainfo?.from
}

onMounted(async () => {
  await init()
})

const paginate = async url => {
  currentPageUrl.value = await url
  await init(currentPageUrl.value, { search: currentSearch.value })
}

const remove = id => {
  if (confirm("Press a button!")) {
    moduleStore.destroy(id)
      .then(async () => {
        await init((currentPageUrl.value ? currentPageUrl.value : false))
      })
      .catch(() => {})
      .finally(() => {
        if(moduleStore.data.length === 0) init()
      })
  }
}

const search = async value => {
  currentSearch.value = value
  await init(false, { search: currentSearch.value })
}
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
          :actions="actions"
          @remove="remove"
          @search="search"
        />
        <AsyncPaginate
          v-if="tData?.length > 0"
          :links="moduleStore.datainfo?.links"
          @paginate="paginate"
        />
      </VCard>
    </VCol>
  </VRow>
</template>
