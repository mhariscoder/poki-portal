<script setup>
import store from '@/store';
import { ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';

const apartmentStore = store.useApartmentStore()
const moduleStore = store.useModuleStore()
const router = useRouter()
const route = useRoute()
const title = ref('Create Apartment')

const form = ref({
  id: '',
  name: '',
  mobile: '',
  sms_mobile: '',
  email: '',
  address: '', 

  car: '', 
  tenant_name: '', 
  tenant_mobile: '', 
  tenant_car: '', 
  tenant_two_name: '', 
  tenant_two_mobile: '', 
  tenant_two_car: '', 
  payable_amount: '',

  modules: [],
})

const handleSubmit = async event => {
  form.value.modules = await []

  const formFields = event.target.elements

  // Iterate through form fields
  for (const field of formFields) {
    if(field.type === 'checkbox' && field.name === 'module' && field.checked) {
      // Push the module id in array
      form.value.modules.push(field.value) 
    }
  }
  
  if(route?.name === 'apartmentEdit') {
    apartmentStore.update(route?.params?.id, form.value).then(res => {
      setTimeout(() => router.back(), 1000)
    })
  }
  else {
    apartmentStore.create(form.value).then(res => {
      setTimeout(() => router.back(), 1000)
    })
  }
}

const getModelValue = module => {
  let findModule = apartmentStore.apartment?.user_module?.find(x => x.module_id === module.id)
  if(findModule !== undefined) {
    return findModule.module_id
  }
}

onMounted(async () => {
  await moduleStore.all()

  

  if(route?.name === 'apartmentEdit') {
    title.value = 'Edit Apartment'
    await apartmentStore.show(route?.params?.id)

    form.value.id = await apartmentStore.apartment?.id
    
    form.value.name = await apartmentStore.apartment?.name
    form.value.mobile = await apartmentStore.apartment?.mobile
    form.value.sms_mobile = await apartmentStore.apartment?.sms_mobile
    form.value.email = await apartmentStore.apartment?.email
    form.value.address = await apartmentStore.apartment?.address 

    form.value.car = await apartmentStore.apartment?.car 
    form.value.tenant_name = await apartmentStore.apartment?.tenant_name 
    form.value.tenant_mobile = await apartmentStore.apartment?.tenant_mobile 
    form.value.tenant_car = await apartmentStore.apartment?.tenant_car 
    form.value.tenant_two_name = await apartmentStore.apartment?.tenant_two_name 
    form.value.tenant_two_mobile = await apartmentStore.apartment?.tenant_two_mobile 
    form.value.tenant_two_car = await apartmentStore.apartment?.tenant_two_car 
    form.value.payable_amount = await apartmentStore.apartment?.payable_amount

    form.value.modules = await apartmentStore.apartment?.modules ?? []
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
                  v-model="form.sms_mobile"
                  autofocus
                  placeholder="SMS Mobile"
                  label="SMS Mobile"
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

              <VCol cols="6">
                <VTextField
                  v-model="form.payable_amount"
                  autofocus
                  placeholder="payable_amount"
                  label="Payable Amount"
                  type="number"
                />
              </VCol>

              <!-- checkbox --> 
              <VCol
                v-if="moduleStore.allModules.length > 0"
                cols="12"
                class="d-flex"
              >
                <VCheckbox
                  v-for="(module, index) in moduleStore.allModules"
                  :key="index"
                  :model-value="getModelValue(module)"
                  :label="module.name?.toUpperCase()"
                  :value="module.id"
                  name="module"
                  class="mr-4"
                />
                <!-- @update:model-value="value => updateModuleCheckbox(module.id, value)" -->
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
