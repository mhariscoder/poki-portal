import { billCreateAllService, billCreateService } from '@/services/bill'
import { defineStore } from 'pinia'

const useBillStore = defineStore('bill', {
  state: () => ({
    
  }),
  actions: {
    create(payload) {
      return new Promise(async (resolve, reject) => {
        return billCreateService(payload)
          .then(res => {
            resolve(res)
          })
          .catch(err => {
            reject(err)
          })
      })
    },
    createAll(payload) {
      return new Promise(async (resolve, reject) => {
        return billCreateAllService(payload)
          .then(res => {
            resolve(res)
          })
          .catch(err => {
            reject(err)
          })
      })
    },
  },
})

export default useBillStore
