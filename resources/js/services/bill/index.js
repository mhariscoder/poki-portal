import fetchInstance from "@/config/fetch"
import { BILL, BILL_FOR_ALL } from "@/constants/api-routes"


const billCreateService = payload => {
  return fetchInstance(BILL, 'POST', payload)
}

const billCreateAllService = payload => {
  return fetchInstance(BILL_FOR_ALL, 'POST', payload)
}

export { billCreateAllService, billCreateService }

