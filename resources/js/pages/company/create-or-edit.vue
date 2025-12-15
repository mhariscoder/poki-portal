<script setup>
import store from '@/store';
import { ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';

const companyStore = store.useCompanyStore()
const router = useRouter()
const route = useRoute()
const title = ref('Create Store')
const isPasswordVisible = ref(false)

const form = ref({
  name: '',
  description: '',
  country: '',
  city: '',
  state: '',
  zip: '',
  address: '',
  company_owner: {
    name: '',
    mobile: '',
    email: '',
    address: '',
  },
})

const handleSubmit = () => {
  if(route?.name === 'companyEdit') {
    console.log('form.value', form.value)
    companyStore.update(route?.params?.id, form.value).then(res => {
      setTimeout(() => router.back(), 1000)
    })
  }
  else {
    companyStore.create(form.value).then(res => {
      setTimeout(() => router.back(), 1000)
    })
  }
}

onMounted(async () => {
  if(route?.name === 'companyEdit') {
    title.value = 'Edit Company'
    await companyStore.show(route?.params?.id)
    form.value = await {
      name: companyStore.company?.name,
      description: companyStore.company?.description,
      country: companyStore.company?.country,
      city: companyStore.company?.city,
      state: companyStore.company?.state,
      zip: companyStore.company?.zip,
      address: companyStore.company?.address,
      company_owner: {
        name: companyStore.company?.owner?.name,
        mobile: companyStore.company?.owner?.mobile,
        email: companyStore.company?.owner?.email,
        address: companyStore.company?.owner?.address,
      },
    }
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
              <!-- name -->
              <VCol cols="6">
                <VTextField
                  v-model="form.name"
                  autofocus
                  placeholder="Name"
                  label="Name"
                  type="text"
                />
              </VCol>

              <!-- description -->
              <VCol cols="6">
                <VTextField
                  v-model="form.description"
                  autofocus
                  placeholder="Description"
                  label="Description"
                  type="text"
                />
              </VCol>

              <!-- country -->
              <VCol cols="6">
                <VTextField
                  v-model="form.country"
                  autofocus
                  placeholder="Country"
                  label="Country"
                  type="text"
                />
              </VCol>

              <!-- city -->
              <VCol cols="6">
                <VTextField
                  v-model="form.city"
                  autofocus
                  placeholder="City"
                  label="City"
                  type="text"
                />
              </VCol>

              <!-- state -->
              <VCol cols="6">
                <VTextField
                  v-model="form.state"
                  autofocus
                  placeholder="State"
                  label="State"
                  type="text"
                />
              </VCol>

              <!-- zip -->
              <VCol cols="6">
                <VTextField
                  v-model="form.zip"
                  autofocus
                  placeholder="Zip"
                  label="Zip"
                  type="text"
                />
              </VCol>

              <!-- address -->
              <VCol cols="6">
                <VTextField
                  v-model="form.address"
                  autofocus
                  placeholder="Address"
                  label="Address"
                  type="text"
                />
              </VCol>


              
              <VCol cols="12">
                <h4 class="text-center mt-4">
                  Company Owner
                </h4>
              </VCol>

              <VCol cols="6">
                <VTextField
                  v-model="form.company_owner.name"
                  autofocus
                  placeholder="Name"
                  label="Name"
                  type="text"
                />
              </VCol>

              <VCol cols="6">
                <VTextField
                  v-model="form.company_owner.mobile"
                  autofocus
                  placeholder="mobile"
                  label="Mobile"
                  type="number"
                />
              </VCol>

              <VCol cols="6">
                <VTextField
                  v-model="form.company_owner.email"
                  autofocus
                  placeholder="email"
                  label="Email"
                  type="email"
                />
              </VCol>

              <VCol cols="6">
                <VTextField
                  v-model="form.company_owner.address"
                  autofocus
                  placeholder="address"
                  label="Address"
                  type="text"
                />
              </VCol>

              <VCol cols="6">
                <VTextField
                  v-model="form.company_owner.password"
                  label="Password"
                  placeholder="············"
                  :type="isPasswordVisible ? 'text' : 'password'"
                  :append-inner-icon="isPasswordVisible ? 'bx-hide' : 'bx-show'"
                  @click:append-inner="isPasswordVisible = !isPasswordVisible"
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
