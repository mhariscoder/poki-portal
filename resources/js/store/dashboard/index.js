import { dashboardIndexService } from '@/services/dashboard'
import { defineStore } from 'pinia'

const useDashboardStore = defineStore('dashbord', {
  state: () => ({
    data: [],
  }),
  actions: {
    index() {
      return new Promise(async (resolve, reject) => {
        return dashboardIndexService()
          .then(async res => {
            this.data = await res?.data
            console.log('this.data', this.data)
            resolve(res)
          })
          .catch(err => {
            reject(err)
          })
      })
    },
  },
})

export default useDashboardStore
