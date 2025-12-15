import fetchInstance from "@/config/fetch"
import { VENDOR, VENDOR_LOGIN, VENDOR_USER } from "@/constants/api-routes"


const vendorCreateService = payload => {
  return fetchInstance(VENDOR, 'POST', payload)
}

const vendorListService = (url, payload) => {
  return fetchInstance((url === false) ? VENDOR : url, 'GET', payload)
}

const vendorShowService = id => {
  return fetchInstance(VENDOR + `/${id}`, 'GET')
}

const vendorUpdateService = (id, payload) => {
  return fetchInstance(VENDOR + `/${id}`, 'PUT', payload)
}

const vendorDestroyService = id => {
  return fetchInstance(VENDOR + `/${id}`, 'DELETE')
}

const vendorLoginService = id => {
  return fetchInstance(VENDOR_LOGIN + `/${id}`, 'POST')
}

const vendorUserListService = (url, payload) => {
  return fetchInstance((url === false) ? VENDOR_USER : url, 'GET', payload)
}

const vendorUserShowService = id => {
  return fetchInstance(VENDOR_USER + `/${id}`, 'GET')
}

const vendorUserCreateService = payload => {
  return fetchInstance(VENDOR_USER, 'POST', payload)
}

const vendorUserUpdateService = (id, payload) => {
  return fetchInstance(VENDOR_USER + `/${id}`, 'PUT', payload)
}

const vendorUserDestroyService = id => {
  return fetchInstance(VENDOR_USER + `/${id}`, 'DELETE')
}

export { vendorCreateService, vendorDestroyService, vendorListService, vendorLoginService, vendorShowService, vendorUpdateService, vendorUserCreateService, vendorUserDestroyService, vendorUserListService, vendorUserShowService, vendorUserUpdateService }
