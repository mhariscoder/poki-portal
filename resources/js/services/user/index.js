import fetchInstance from "@/config/fetch"
import { USER, USERS } from "@/constants/api-routes"


const userCreateService = payload => {
  return fetchInstance(USER, 'POST', payload)
}

const userListService = payload => {
  return fetchInstance(USERS, 'GET', payload)
}

const userShowService = id => {
  return fetchInstance(USER + `/${id}`, 'GET')
}

const userUpdateService = (id, payload) => {
  return fetchInstance(USER + `/${id}`, 'PUT', payload)
}

export { userCreateService, userListService, userShowService, userUpdateService }

