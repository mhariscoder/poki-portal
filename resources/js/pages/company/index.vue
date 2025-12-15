<script setup>
import store from '@/store'
import { defineAsyncComponent, defineProps, onMounted, ref } from 'vue'

const props = defineProps(['t-head', 't-data'])
const router = useRouter()
const companyStore = store.useCompanyStore()
const authStore = store.useAuthStore()
const AsyncVCardTitle = defineAsyncComponent(() => import('@/components/VCardTitle.vue'))
const AsyncDemoSimpleTableBasics = defineAsyncComponent(() => import('@/views/pages/tables/DemoSimpleTableBasics.vue'))
const AsyncPaginate = defineAsyncComponent(() => import('@/components/Paginate.vue'))

const title = 'Store'

const tHead = [
  'No.', 'Name', 'Country', 'City', 'Zip', 'Created At', 'Action',
]

const addUrl = '/company/create'
const tData = ref([])
const from = ref(0)
const currentPageUrl = ref(null)
const currentSearch = ref('')

const actions = [
  {
    title: 'Login',

    // icon: 'bx:log-in',
    action: id => {return login(id)},
    type: "button",
    can: authStore?.user?.is_super_admin,
  },
]

const init = async (url = false, payload) => {
  await companyStore.index(url, payload)

  tData.value = await companyStore.data.map((item, index) => ({
    id: item?.id,
    name: item?.name,
    country: item?.country,
    city: item?.city,
    zip: item?.zip,
    created_at: item?.created_at,
  }))

  from.value = companyStore.datainfo?.from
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
    companyStore.destroy(id)
      .then(async () => {
        await init((currentPageUrl.value ? currentPageUrl.value : false))
      })
      .catch(() => {})
      .finally(() => {
        if(companyStore.data.length === 0) init()
      })
  }
}

const login = async id => {
  await companyStore.login(id)
    .then(() => {
      router.push('/dashboard')
    })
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
          :links="companyStore.datainfo?.links"
          @paginate="paginate"
        />
      </VCard>
    </VCol>
  </VRow>
</template>
