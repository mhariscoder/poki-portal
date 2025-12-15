import fetchInstance from "@/config/fetch"
import { LATEST_PAYMENT, PAYMENT, PAYMENT_HISTORY, PAYMENT_STATUS } from "@/constants/api-routes"


const paymentCreateService = payload => {
  return fetchInstance(PAYMENT, 'POST', payload)
}

const paymentHistoryService = id => {
  return fetchInstance(PAYMENT_HISTORY + `/${id}`, 'GET')
}

const paymentStatusService = id => {
  return fetchInstance(PAYMENT_STATUS + `/${id}`, 'GET')
}

const paymentLatestPaymentService = id => {
  return fetchInstance(LATEST_PAYMENT + `/${id}`, 'GET')
}

export { paymentCreateService, paymentHistoryService, paymentLatestPaymentService, paymentStatusService }

