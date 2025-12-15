import fetchInstance from "@/config/fetch"
import { APARTMENT, APARTMENT_EXPORT, APARTMENT_RESET_PASSWORD } from "@/constants/api-routes"


const apartmentCreateService = payload => {
  return fetchInstance(APARTMENT, 'POST', payload)
}

const apartmentListService = (url, payload) => {
  return fetchInstance((url === false) ? APARTMENT : url, 'GET', payload)
}

const apartmentShowService = id => {
  return fetchInstance(APARTMENT + `/${id}`, 'GET')
}

const apartmentUpdateService = (id, payload) => {
  return fetchInstance(APARTMENT, 'PUT', payload)
}

const apartmentDestroyService = payload => {
  return fetchInstance(APARTMENT, 'DELETE', payload)
}

const apartmentExportsService = id => {
  return fetchInstance(APARTMENT_EXPORT, 'GET')
}

const apartmentResetPasswordService = id => {
  return fetchInstance(APARTMENT_RESET_PASSWORD + `/${id}`, 'GET')
}

const apartmentResetPasswordSetService = payload => {
  return fetchInstance(APARTMENT_RESET_PASSWORD, 'POST', payload)
}

export {
  apartmentCreateService,
  apartmentDestroyService,
  apartmentExportsService,
  apartmentListService,
  apartmentResetPasswordService,
  apartmentResetPasswordSetService,
  apartmentShowService,
  apartmentUpdateService,
}
