<script setup>
import store from '@/store';
import { ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';

const vendorStore = store.useVendorStore()
const router = useRouter()
const route = useRoute()
const title = ref('Create Store/Vendor')
const isPasswordVisible = ref(false)

const form = ref({
  name: '',
  description: '',
  country: '',
  city: '',
  state: '',
  zip: '',
  address: '',
  vendor_owner: {
    name: '',
    mobile: '',
    email: '',
    address: '',
  },
})

const handleSubmit = () => {
  if(route?.name === 'vendorEdit') {
    console.log('form.value', form.value)
    vendorStore.update(route?.params?.id, form.value).then(res => {
      setTimeout(() => router.back(), 1000)
    })
  }
  else {
    vendorStore.create(form.value).then(res => {
      setTimeout(() => router.back(), 1000)
    })
  }
}

onMounted(async () => {
  if(route?.name === 'vendorEdit') {
    title.value = 'Edit Vendor'
    await vendorStore.show(route?.params?.id)
    form.value = await {
      name: vendorStore.vendor?.name,
      description: vendorStore.vendor?.description,
      country: vendorStore.vendor?.country,
      city: vendorStore.vendor?.city,
      state: vendorStore.vendor?.state,
      zip: vendorStore.vendor?.zip,
      address: vendorStore.vendor?.address,
      vendor_owner: {
        name: vendorStore.vendor?.owner?.name,
        mobile: vendorStore.vendor?.owner?.mobile,
        email: vendorStore.vendor?.owner?.email,
        address: vendorStore.vendor?.owner?.address,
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
                  Store Owner
                </h4>
              </VCol>

              <VCol cols="6">
                <VTextField
                  v-model="form.vendor_owner.name"
                  autofocus
                  placeholder="Name"
                  label="Name"
                  type="text"
                />
              </VCol>

              <VCol cols="6">
                <VTextField
                  v-model="form.vendor_owner.mobile"
                  autofocus
                  placeholder="mobile"
                  label="Mobile"
                  type="number"
                />
              </VCol>

              <VCol cols="6">
                <VTextField
                  v-model="form.vendor_owner.email"
                  autofocus
                  placeholder="email"
                  label="Email"
                  type="email"
                />
              </VCol>

              <VCol cols="6">
                <VTextField
                  v-model="form.vendor_owner.address"
                  autofocus
                  placeholder="address"
                  label="Address"
                  type="text"
                />
              </VCol>

              <VCol cols="6">
                <VTextField
                  v-model="form.vendor_owner.password"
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
