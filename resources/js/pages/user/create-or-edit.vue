<script setup>
import store from '@/store'
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const companyStore = store.useCompanyStore ()
const router = useRouter()
const route = useRoute()
const title = ref('Create User')

const form = ref({
  id: '',
  name: '',
  mobile: '',
  email: '',
  address: '', 

  car: '', 
  tenant_name: '', 
  tenant_mobile: '', 
  tenant_car: '', 
  tenant_two_name: '', 
  tenant_two_mobile: '', 
  tenant_two_car: '',
})

const handleSubmit = () => {
  if(route?.name === 'userEdit') {
    companyStore.userupdate(route?.params?.id, form.value).then(res => {
      setTimeout(() => router.back(), 1000)
    })
  }
  else {
    companyStore.usercreate(form.value).then(res => {
      setTimeout(() => router.back(), 1000)
    })
  }
}

onMounted(async () => {
  if(route?.name === 'userEdit') {
    title.value = 'Edit Apartment'
    await companyStore.usershow(route?.params?.id)

    form.value = await companyStore.companyUser
  }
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
                  v-model="form.name"
                  autofocus
                  placeholder="Name"
                  label="Name"
                  type="text"
                />
              </VCol>

              <VCol cols="6">
                <VTextField
                  v-model="form.mobile"
                  autofocus
                  placeholder="mobile"
                  label="Mobile"
                  type="number"
                />
              </VCol>

              <VCol cols="6">
                <VTextField
                  v-model="form.email"
                  autofocus
                  placeholder="email"
                  label="Email"
                  type="email"
                />
              </VCol>

              <VCol cols="6">
                <VTextField
                  v-model="form.address"
                  autofocus
                  placeholder="address"
                  label="Address"
                  type="text"
                />
              </VCol>

              <VCol cols="6">
                <VTextField
                  v-model="form.car"
                  autofocus
                  placeholder="car"
                  label="Car"
                  type="text"
                />
              </VCol>

              <VCol cols="6">
                <VTextField
                  v-model="form.tenant_name"
                  autofocus
                  placeholder="tenant_name"
                  label="Tenant Name"
                  type="text"
                />
              </VCol>

              <VCol cols="6">
                <VTextField
                  v-model="form.tenant_mobile"
                  autofocus
                  placeholder="tenant_mobile"
                  label="Tenant Mobile"
                  type="number"
                />
              </VCol>

              <VCol cols="6">
                <VTextField
                  v-model="form.tenant_car"
                  autofocus
                  placeholder="tenant_car"
                  label="Tenant Car"
                  type="text"
                />
              </VCol>

              <VCol cols="6">
                <VTextField
                  v-model="form.tenant_two_name"
                  autofocus
                  placeholder="tenant_two_name"
                  label="Tenant Two Name"
                  type="text"
                />
              </VCol>

              <VCol cols="6">
                <VTextField
                  v-model="form.tenant_two_mobile"
                  autofocus
                  placeholder="tenant_two_mobile"
                  label="Tenant Two Mobile"
                  type="number"
                />
              </VCol>

              <VCol cols="6">
                <VTextField
                  v-model="form.tenant_two_car"
                  autofocus
                  placeholder="tenant_two_car"
                  label="Tenant Two Car"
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
