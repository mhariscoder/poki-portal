import { apartmentResetPasswordSetService, apartmentCreateService, apartmentDestroyService, apartmentExportsService, apartmentListService, apartmentResetPasswordService, apartmentShowService, apartmentUpdateService } from '@/services/apartment'
import { defineStore } from 'pinia'

const useApartmentStore = defineStore('apartment', {
  state: () => ({
    data: [],
    apartment: {},
    datainfo: {},
  }),
  actions: {
    index(url, payload) {
      return new Promise(async (resolve, reject) => {
        return apartmentListService(url, payload)
          .then(async res => {
            this.data = await res?.data?.data
            this.datainfo = await {
              current_page: res?.data?.current_page ?? null,
              first_page_url: res?.data?.first_page_url ?? null,
              from: res?.data?.from ?? null,
              last_page: res?.data?.last_page ?? null,
              last_page_url: res?.data?.last_page_url ?? null,
              links: res?.data?.links ?? null,
              next_page_url: res?.data?.next_page_url ?? null,
              path: res?.data?.path ?? null,
              per_page: res?.data?.per_page ?? null,
              prev_page_url: res?.data?.prev_page_url ?? null,
              to: res?.data?.to ?? null,
              total: res?.data?.total ?? null,
            }
            resolve(res)
          })
          .catch(err => {
            reject(err)
          })
      })
    },
    create(payload) {
      return new Promise(async (resolve, reject) => {
        return apartmentCreateService(payload)
          .then(res => {
            
            resolve(res)
          })
          .catch(err => {
            reject(err)
          })
      })
    },
    show(id) {
      return new Promise(async (resolve, reject) => {
        return apartmentShowService(id)
          .then(async res => {
            this.apartment = await res?.data
            resolve(res)
          })
          .catch(err => {
            reject(err)
          })
      })
    },
    update(id, payload) {
      return new Promise(async (resolve, reject) => {
        return apartmentUpdateService(id, payload)
          .then(res => {
              
            resolve(res)
          })
          .catch(err => {
            reject(err)
          })
      })
    },
    destroy(payload) {
      return new Promise(async (resolve, reject) => {
        return apartmentDestroyService(payload)
          .then(res => {
              
            resolve(res)
          })
          .catch(err => {
            reject(err)
          })
      })
    },
    exports() {
      return new Promise(async (resolve, reject) => {
        return apartmentExportsService()
          .then(async res => {
            console.log('res', res)
            resolve(res)
          })
          .catch(err => {
            reject(err)
          })
      })
    },
    resetPassword(id) {
      return new Promise(async (resolve, reject) => {
        return apartmentResetPasswordService(id)
          .then(async res => {
            console.log('res', res)
            resolve(res)
          })
          .catch(err => {
            reject(err)
          })
      })
    },
    resetPasswordSet(payload) {
      return new Promise(async (resolve, reject) => {
        return apartmentResetPasswordSetService(payload)
          .then(async res => {
            console.log('res', res)
            resolve(res)
          })
          .catch(err => {
            reject(err)
          })
      })
    },
  },
})

export default useApartmentStore
/* eslint-enable */
