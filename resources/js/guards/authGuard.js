import store from "@/store"

const authGuard = async (to, from, next) => {
  const authStore = store.useAuthStore()

  if (!authStore.token) {
    // Redirect to login page if not authenticated
    next('/login')
  } 

  next()

  // else {
  //   try {
  //     // Fetch user information
  //     await authStore.verify()

  //     // Continue with the navigation after a successful user fetch
  //     next()
  //   } catch (error) {
  //     console.log(error)

  //     // If an error occurs during user information fetching, log the user out and redirect to login
  //     authStore.logout()
  //     next('/login')
  //   }
  // }
}

export default authGuard
