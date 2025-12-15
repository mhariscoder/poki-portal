import fetchInstance from "@/config/fetch"
import { COMPANY, COMPANY_LOGIN, COMPANY_USER } from "@/constants/api-routes"


const companyCreateService = payload => {
  return fetchInstance(COMPANY, 'POST', payload)
}

const companyListService = (url, payload) => {
  return fetchInstance((url === false) ? COMPANY : url, 'GET', payload)
}

const companyShowService = id => {
  return fetchInstance(COMPANY + `/${id}`, 'GET')
}

const companyUpdateService = (id, payload) => {
  return fetchInstance(COMPANY + `/${id}`, 'PUT', payload)
}

const companyDestroyService = id => {
  return fetchInstance(COMPANY + `/${id}`, 'DELETE')
}

const companyLoginService = id => {
  return fetchInstance(COMPANY_LOGIN + `/${id}`, 'POST')
}

const companyUserListService = (url, payload) => {
  return fetchInstance((url === false) ? COMPANY_USER : url, 'GET', payload)
}

const companyUserShowService = id => {
  return fetchInstance(COMPANY_USER + `/${id}`, 'GET')
}

const companyUserCreateService = payload => {
  return fetchInstance(COMPANY_USER, 'POST', payload)
}

const companyUserUpdateService = (id, payload) => {
  return fetchInstance(COMPANY_USER + `/${id}`, 'PUT', payload)
}

const companyUserDestroyService = id => {
  return fetchInstance(COMPANY_USER + `/${id}`, 'DELETE')
}

export { companyCreateService, companyDestroyService, companyListService, companyLoginService, companyShowService, companyUpdateService, companyUserCreateService, companyUserDestroyService, companyUserListService, companyUserShowService, companyUserUpdateService }
