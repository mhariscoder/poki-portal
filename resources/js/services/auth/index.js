import fetchInstance from "@/config/fetch"
import { LOGIN, USER } from "@/constants/api-routes"

const loginService = payload => {
  return fetchInstance(LOGIN, 'POST', payload)

  // return AxiosInstance.post(LOGIN, payload)
}

const logoutService = payload => {
  // return AxiosInstance.post(LOGIN, payload)
}

const authService = () => {
  return fetchInstance(USER, 'GET')
}

const authUpdateService = payload => {
  return fetchInstance(USER, 'PUT', payload)
}


export { authService, authUpdateService, loginService }

