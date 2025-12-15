<script setup>
import store from '@/store'
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const paymentStore = store.usePaymentStore()
const router = useRouter()
const route = useRoute()
const title = ref('Collect Payment')
const isShowCheque = ref(false)
const paymentCategoryItems = ['Maintainence', 'Color', 'Parking', 'Other']
const paymentTypeItems = ['Cash', 'Cheque', 'Online']

const form = ref({
  cheque_number: "",
  description: "",
  paid_amount: "",
  party_id: route?.params?.party_id,
  payment_category: ["Other"],
  payment_type: "Cash",
})

const handleSubmit = () => {
  form.value.payment_category = form.value.payment_category.join(', ')
  if(route?.name === 'paymentEdit') {
    paymentStore.update(route?.params?.id, form.value).then(res => {
      setTimeout(() => router.back(), 1000)
    })
  }
  else {
    paymentStore.create(form.value).then(res => {
      setTimeout(() => router.back(), 1000)
    })
  }
}

onMounted(async () => {
  if(route?.name === 'paymentEdit') {
    title.value = 'Edit Payment'
    await paymentStore.show(route?.params?.id)

    form.value = await paymentStore.payment
  }
})

watch(() => form.value.payment_type, val => {
  if(val === 'Cheque') isShowCheque.value = true
  else isShowCheque.value = false
})
</script>

<template>
  <VRow>
    <VCol cols="12">
      <VCard>
        <VCardTitle class="mb-5">
          {{ title }}
        </VCardTitle>
        <VCardText>
          <VForm @submit.prevent="handleSubmit">
            <VRow>
              <VCol cols="6">
                <VTextField
                  v-model="form.paid_amount"
                  autofocus
                  placeholder="Paid amount"
                  label="Paid amount"
                  type="number"
                />
              </VCol>
              
              <VCol cols="6">
                <VTextField
                  v-model="form.description"
                  autofocus
                  placeholder="Description"
                  label="Description"
                  type="text"
                />
              </VCol>
              
              
              
              <VCol cols="6">
                <VSelect
                  v-model="form.payment_category"
                  placeholder="Payment Category"
                  label="Payment Category" 
                  :items="paymentCategoryItems"
                  multiple
                  return-object
                />
              </VCol>
              <VCol cols="6">
                <VSelect
                  v-model="form.payment_type"
                  placeholder="Payment Type"
                  label="Payment Type" 
                  :items="paymentTypeItems"
                  return-object
                />
              </VCol>

              <VCol cols="6">
                <VTextField
                  v-show="isShowCheque"
                  v-model="form.cheque_number"
                  autofocus
                  placeholder="Cheque Number"
                  label="Cheque Number"
                  type="text"
                />
              </VCol>
              <!-- submit -->
              <VCol
                cols="12"
                class="text-right"
              >
                <VBtn type="submit">
                  Submit
                </VBtn>
              </VCol>
            </VRow>
          </VForm>
        </VCardText>
      </VCard>
    </VCol>
  </VRow>
</template>
