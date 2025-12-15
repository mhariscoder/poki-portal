<script>
import useApartmentStore from '@/store/apartment'
import { ref } from 'vue'

export default {
  setup() {
    const route = useRoute()
    const apartmentStore = useApartmentStore()
    const token = route.params.token

    const password = ref('')
    const passwordConfirmation = ref('')

    const resetPassword = () => {
      const payload = {
        password: password.value,
        password_confirmation: passwordConfirmation.value,
        token: token,
      }

      apartmentStore.resetPasswordSet(payload)
    }

    return {
      password,
      passwordConfirmation,
      token,
      resetPassword,
    }
  },
}
</script>


<template>
  <div>
    <form @submit.prevent="resetPassword">
      <div>
        <label for="password">Password</label>
        <input
          id="password"
          v-model="password"
          type="password"
          required
        >
      </div>
      <div>
        <label for="password_confirmation">Confirm Password</label>
        <input
          id="password_confirmation"
          v-model="passwordConfirmation"
          type="password"
          required
        >
      </div>
      <button type="submit">
        Reset Password
      </button>
    </form>
  </div>
</template>
