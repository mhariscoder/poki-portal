import { userCreateService, userListService, userShowService, userUpdateService } from '@/services/user'
import { defineStore } from 'pinia'

const useUserStore = defineStore('user', {
  state: () => ({
    data: [],
    user: {},
  }),
  actions: {
    index() {
      return new Promise(async (resolve, reject) => {
        return userListService()
          .then(async res => {
            this.data = await res?.data?.data
            resolve(res)
          })
          .catch(err => {
            reject(err)
          })
      })
    },
    create(payload) {
      return new Promise(async (resolve, reject) => {
        return userCreateService(payload)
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
        return userShowService(id)
          .then(async res => {
            this.user = await res?.data
            resolve(res)
          })
          .catch(err => {
            reject(err)
          })
      })
    },
    update(id, payload) {
      return new Promise(async (resolve, reject) => {
        return userUpdateService(id, payload)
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

export default useUserStore
