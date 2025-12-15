<script setup>
import router from '@/router';
import store from '@/store';
import { ref } from 'vue';
const authStore = store.useAuthStore()
const isPasswordVisible = ref(false)
const isConfirmPasswordVisible = ref(false)

const accountData = {
  name: authStore.user?.name,
  mobile: authStore.user?.mobile,
  sms_mobile: authStore.user?.sms_mobile,
  email: authStore.user?.email,
  password: '',
  password_confirmation: '',
}

const handleSubmit = () => {
  authStore.update(accountData).then(() => setTimeout(() => {router.back()}, 1000))
}

</script>

<template>
  <VRow>
    <VCol cols="12">
      <VCard title="Account Details">
        <VCardText class="d-flex">
          <VForm @submit.prevent="handleSubmit" class="w-100">
            <VRow>
              <VCol cols="6">
                <VTextField
                  v-model="accountData.name"
                  autofocus
                  placeholder="Name"
                  label="Name"
                  type="text"
                />
              </VCol>

              <VCol cols="6">
                <VTextField
                  v-model="accountData.email"
                  autofocus
                  placeholder="email"
                  label="Email"
                  type="email"
                />
              </VCol>

              <VCol cols="6">
                <VTextField
                  v-model="accountData.mobile"
                  autofocus
                  placeholder="mobile"
                  label="Mobile"
                  type="number"
                />
              </VCol>

              <VCol cols="6">
                <VTextField
                  v-model="accountData.sms_mobile"
                  autofocus
                  placeholder="SMS Mobile"
                  label="SMS Mobile"
                  type="number"
                />
              </VCol>

              <VCol cols="6">
                <VTextField
                  v-model="accountData.password"
                  label="Password"
                  placeholder="············"
                  :type="isPasswordVisible ? 'text' : 'password'"
                  :append-inner-icon="isPasswordVisible ? 'bx-hide' : 'bx-show'"
                  @click:append-inner="isPasswordVisible = !isPasswordVisible"
                />
              </VCol>

              <VCol cols="6">
                <VTextField
                  v-model="accountData.password_confirmation"
                  label="Confirm Password"
                  placeholder="············"
                  :type="isConfirmPasswordVisible ? 'text' : 'password'"
                  :append-inner-icon="isConfirmPasswordVisible ? 'bx-hide' : 'bx-show'"
                  @click:append-inner="isConfirmPasswordVisible = !isConfirmPasswordVisible"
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
