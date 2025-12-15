import { paymentCreateService, paymentHistoryService, paymentLatestPaymentService, paymentStatusService } from '@/services/payment'
import { defineStore } from 'pinia'

const usePaymentStore = defineStore('payment', {
  state: () => ({
    data: [],
    histories: [],
    payment: {},
    statusInfo: {},
    latestPaymentInfo: {},
    datainfo: {},
  }),
  actions: {
    index(url) {
      return new Promise(async (resolve, reject) => {
        
      })
    },
    create(payload) {
      return new Promise(async (resolve, reject) => {
        return paymentCreateService(payload)
          .then(res => {
            resolve(res)
          })
          .catch(err => {
            reject(err)
          })
      })
    },
    show(id) {
      
    },
    update(id, payload) {
      
    },
    destroy(payload) {
      

    },
    history(id) {
      return new Promise(async (resolve, reject) => {
        return paymentHistoryService(id)
          .then(async res => {
            this.histories = await res?.data
            resolve(res)
          })
          .catch(err => {
            reject(err)
          })
      })
    },
    status(id) {
      return new Promise(async (resolve, reject) => {
        return paymentStatusService(id)
          .then(async res => {
            this.statusInfo = await res?.data
            resolve(res)
          })
          .catch(err => {
            reject(err)
          })
      })
    },
    latestPayment(id) {
      return new Promise(async (resolve, reject) => {
        return paymentLatestPaymentService(id)
          .then(async res => {
            this.latestPaymentInfo = await res?.data
            resolve(res)
          })
          .catch(err => {
            reject(err)
          })
      })
    },
  },
})

export default usePaymentStore
