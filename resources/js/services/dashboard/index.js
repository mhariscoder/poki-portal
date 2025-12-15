import fetchInstance from "@/config/fetch"
import { DASHBOARD } from "@/constants/api-routes"

const dashboardIndexService = () => {
  return fetchInstance(DASHBOARD, 'GET')
}

export { dashboardIndexService }
