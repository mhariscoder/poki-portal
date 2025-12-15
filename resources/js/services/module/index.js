import fetchInstance from "@/config/fetch"
import { MODULE } from "@/constants/api-routes"

const moduleAllService = () => {
  return fetchInstance(MODULE + `/all`, 'GET')
}

const moduleCreateService = payload => {
  return fetchInstance(MODULE, 'POST', payload)
}

const moduleListService = (url, payload) => {
  return fetchInstance((url === false) ? MODULE : url, 'GET', payload)
}

const moduleShowService = id => {
  return fetchInstance(MODULE + `/${id}`, 'GET')
}

const moduleUpdateService = (id, payload) => {
  return fetchInstance(MODULE + `/${id}`, 'PUT', payload)
}

const moduleDestroyService = id => {
  return fetchInstance(MODULE + `/${id}`, 'DELETE')
}

export { moduleAllService, moduleCreateService, moduleDestroyService, moduleListService, moduleShowService, moduleUpdateService }

