<script setup>
import store from '@/store'
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const billStore = store.useBillStore ()
const router = useRouter()
const route = useRoute()
const title = ref('Create Bill For All')
const year = new Date().getFullYear()

const month = [
  'January ' + year,
  'February ' + year,
  'March ' + year,
  'April ' + year,
  'May ' + year,
  'June ' + year,
  'July ' + year,
  'August ' + year,
  'September ' + year,
  'October ' + year,
  'November ' + year,
  'December ' + year,
]

const form = ref({ 
  amount: '',
  description: month[0],
})

const handleSubmit = () => {
  billStore.createAll(form.value).then(res => {
    setTimeout(() => router.back(), 1000)
  })
}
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
                  v-model="form.amount"
                  autofocus
                  placeholder="amount"
                  label="Amount"
                  type="number"
                />
              </VCol>
              <!--
                <VCol cols="6">
                <VTextField
                v-model="form.description"
                autofocus
                placeholder="description"
                label="Description"
                type="description"
                />
                </VCol>
              -->
              <VCol cols="6">
                <VSelect
                  v-model="form.description"
                  placeholder="Payment Category"
                  label="Payment Category" 
                  :items="month"
                  return-object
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
