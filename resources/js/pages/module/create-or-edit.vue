<script setup>
import store from '@/store'
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const moduleStore = store.useModuleStore()
const router = useRouter()
const route = useRoute()
const title = ref('Create Module')

const form = ref({
  name: '',
  description: '',
  status: false,
})

const handleSubmit = () => {
  if(route?.name === 'moduleEdit') {
    moduleStore.update(route?.params?.id, form.value).then(res => {
      setTimeout(() => router.back(), 1000)
    })
  }
  else {
    moduleStore.create(form.value).then(res => {
      setTimeout(() => router.back(), 1000)
    })
  }
}

onMounted(async () => {
  if(route?.name === 'moduleEdit') {
    title.value = 'Edit Module'
    await moduleStore.show(route?.params?.id)
    form.value = await {
      name: moduleStore.module?.name,
      description: moduleStore.module?.description,
      status: moduleStore.module?.status ? '1' : '0',
    }

    console.log(form.value)
  }
})
</script>

<template>
  <VRow>
    <VCol cols="6">
      <VCard>
        <VCardTitle class="mb-5">
          {{ title }}
        </VCardTitle>
        <VCardText>
          <VForm @submit.prevent="handleSubmit">
            <VRow>
              <!-- name -->
              <VCol cols="12">
                <VTextField
                  v-model="form.name"
                  autofocus
                  placeholder="Name"
                  label="Name"
                  type="text"
                />
              </VCol>

              <!-- description -->
              <VCol cols="12">
                <VTextField
                  v-model="form.description"
                  autofocus
                  placeholder="Description"
                  label="Description"
                  type="text"
                />
              </VCol>

              <!-- checkbox -->
              <VCol cols="12">
                <VCheckbox
                  v-model="form.status"
                  placeholder="Status"
                  label="Status"
                  value="1"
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
