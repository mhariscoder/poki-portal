<script setup>
import store from '@/store'
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const billStore = store.useBillStore ()
const router = useRouter()
const route = useRoute()
const title = ref('Create Bill')
const year = new Date().getFullYear()

const form = ref({ 
  amount: '',
  description: '',
  party_id: route?.params?.id, 
})

const handleSubmit = () => {
  billStore.create(form.value).then(res => {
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

              <VCol cols="6">
                <VTextField
                  v-model="form.description"
                  autofocus
                  placeholder="description"
                  label="Description"
                  type="description"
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
