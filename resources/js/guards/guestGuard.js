import store from "@/store"

const guestGuard = (to, from, next) => {
  const authStore = store.useAuthStore()

  if (authStore.token) next('/dashboard')
  else next()
}

export default guestGuard
