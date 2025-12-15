<script setup>
import store from '@/store'
import { defineAsyncComponent, defineProps, onMounted, ref } from 'vue'


const props = defineProps(['t-head', 't-data'])
const authStore = store.useAuthStore()
const apartmentStore = store.useApartmentStore()
const paymentStore = store.usePaymentStore()

const AsyncVCardTitle = defineAsyncComponent(() => import('@/components/VCardTitle.vue'))
const AsyncDemoSimpleTableBasics = defineAsyncComponent(() => import('@/views/pages/tables/DemoSimpleTableBasics.vue'))
const AsyncPaginate = defineAsyncComponent(() => import('@/components/Paginate.vue'))

const title = 'Apartment'

const tHead = [
  'No.', 'Name', 'Email', 'Address', 'Mobile', 'Balance', 'Car', 'Created At', 'Action',
]

const addUrl = '/apartment/create'
const tData = ref([])
const from = ref(0)
const currentPageUrl = ref(null)
const currentSearch = ref('')
const modalOpen = ref(false)
const modalHeading = ref('')
const modalHtml = ref('')

const actions = [
  {
    title: 'Create Payment',

    // icon: 'bx:money',
    action: id => {return `payment/${id}/create`},
    type: "link",
    can: true,
  },
  {
    title: 'Create Bill',

    // icon: 'bx:spreadsheet',
    action: id => {return `bill/${id}/create`},
    type: "link",
    can: authStore?.user?.user_type === 'admin',
  },
  {
    title: 'History',

    // icon: 'bx:money-withdraw',
    action: id => {return history(id)},
    type: "button",
    can: true,
  },
  {
    title: 'Latest Payment',

    // icon: 'bx:dollar-circle',
    action: (id, object) => {return latestPayment(id, object)},
    type: "button",
    can: true,
  },
  {
    title: 'Status',

    // icon: 'bx:radio-circle-marked',
    action: id => {return status(id)},
    type: "button",
    can: true,
  },
  {
    title: 'Reset Password',
    action: id => {return resetPassword(id)},
    type: "button",
    can: true,
  },
]

const init = async (url = false, payload) => {
  await apartmentStore.index(url, payload)

  tData.value = await apartmentStore.data.map((item, index) => ({
    id: item?.id,
    name: item?.name,
    email: item?.email,
    address: item?.address,
    mobile: item?.mobile,
    balance: item?.balance,
    car: item?.car,
    created_at: item?.created_at,
  }))

  from.value = apartmentStore.datainfo?.from
}

const paginate = async url => {
  currentPageUrl.value = await url
  await init(currentPageUrl.value, { search: currentSearch.value })
}

const remove = id => {
  if (confirm("Press a button!")) {
    apartmentStore.destroy({ id: id })
      .then(async () => {
        await init((currentPageUrl.value ? currentPageUrl.value : false))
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

const exports = () => {
  apartmentStore.exports().then(res => {
    window.location.assign('storage/' + res.data)
  })
} 

const history = async id => {
  if(id) {
    modalHeading.value = 'Payment History'
    modalHtml.value = ''
    await paymentStore.history(id)
    if(paymentStore.histories?.length > 0) {
      for (const key in paymentStore.histories) {
        if (Object.hasOwnProperty.call(paymentStore.histories, key)) {
          const element = paymentStore.histories[key]


          // <p><b>Apartment No:</b> ${element.party.address}</p>
          //     <p><b>Apartment Owner:</b> ${element.party.name}</p>
          modalHtml.value += `<div class="mb-4 pb-4"><p><b>Receipt No:</b> ${element.id}</p>
              
              <p><b>Amount:</b> ${element.paid_amount}</p>
              <p><b>Payment Date:</b>  ${element.created_at} </p>
              <p><b>For the Month of :</b>  ${element.description} </p>
              <p><b>Payment category :</b>  ${element.payment_category} </p>
              <p><b>Payment type :</b>  ${element.payment_type} </p>`
          if(element.cheque_number) modalHtml.value += `<p><b>Cheque Number:</b>  ${element.cheque_number} </p>`
          modalHtml.value += `</div>`
        }
      }
    } else {
      modalHtml.value += `<div class="mb-4 pb-4"><p><b>History not found</b></p></div>`
    }
    modalOpen.value = true
  }
}

const status = async id => {
  if(id) {
    modalHeading.value = 'Payment Status'
    modalHtml.value = ''
    await paymentStore.status(id)

    const statusInfo = paymentStore.statusInfo
    if(Object.keys(statusInfo)?.length> 0) {
      modalHtml.value += `<div class="mb-4 pb-4">
          <p><b>Billed Amount:</b> ${statusInfo.billed_amount}</p>
          <p><b>Paid Amount:</b>  ${statusInfo.paid_amount} </p>
          <p><b>Remaining Amount :</b>  ${statusInfo.remaining_amount} </p>
          <p><b>Party Id :</b>  ${statusInfo.party_id} </p>`
    } else {
      modalHtml.value += `<div class="mb-4 pb-4"><p><b>History not found</b></p></div>`
    }
    modalOpen.value = true
  }
}

const latestPayment = async (id, object) => {
  if(id) {
    modalHeading.value = 'Current Payment Info'
    modalHtml.value = ''
    await paymentStore.latestPayment(id)

    const latestPaymentInfo = paymentStore.latestPaymentInfo
    if(latestPaymentInfo && Object.keys(latestPaymentInfo)?.length > 0) {
      modalHtml.value += `<div class="mb-4 pb-4"><p><b>Receipt No:</b> ${latestPaymentInfo.id}</p>
        <p><b>Address:</b> ${object?.address}</p>
        <p><b>Amount:</b> ${latestPaymentInfo.paid_amount}</p>
        <p><b>Payment Date:</b>  ${latestPaymentInfo.created_at} </p>
        <p><b>Payment Purpose :</b>  ${latestPaymentInfo.description} </p>
        <p><b>Payment category :</b>  ${latestPaymentInfo.payment_category} </p>
        <p><b>Payment type :</b>  ${latestPaymentInfo.payment_type} </p>`
      if(latestPaymentInfo.cheque_number) modalHtml.value += `<p><b>Cheque Number:</b>  ${latestPaymentInfo.cheque_number} </p>`
      modalHtml.value += `</div>`
    } else {
      modalHtml.value += `<div class="mb-4 pb-4"><p><b>History not found</b></p></div>`
    }
    modalOpen.value = true
  }
}

const resetPassword = async id => {
  apartmentStore.resetPassword(id)
}

const closeModal = () => {
  modalOpen.value = false
}

onMounted(async () => {
  await init()
})
</script>

<template>
  <VDialog
    v-model="modalOpen"
    max-width="500"
  >
    <VCard>
      <VCardTitle class="d-flex">
        <div v-html="modalHeading" />
        <VSpacer />
        <VBtn
          icon
          @click="closeModal"
        >
          <VIcon>mdi-close</VIcon>
        </VBtn>
      </VCardTitle>
      <VCardText v-html="modalHtml" />
    </VCard>
  </VDialog>
  
  <VRow>
    <VCol cols="12">
      <VCard>
        <AsyncVCardTitle
          :title="title"
          :add-url="addUrl"
          :export="1"
          @exports="exports"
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
          :links="apartmentStore.datainfo?.links"
          @paginate="paginate"
        />
      </VCard>
    </VCol>
  </VRow>
</template>
