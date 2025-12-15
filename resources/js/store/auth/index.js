import { isJson } from '@/helpers'
import { getItem, removeItem, setItem } from '@/helpers/local-storage'
import { authService, authUpdateService, loginService } from '@/services/auth'
import { defineStore } from 'pinia'

const useAuthStore = defineStore('auth', {
  state: () => ({
    auth: false,
    loading: false,
    user: (isJson(getItem('user')) ? JSON.parse(getItem('user')) : null) ?? null,
    token: getItem('token') ?? null,
    adminuser: (isJson(getItem('adminuser')) ? JSON.parse(getItem('adminuser')) : null) ?? null,
    admintoken: getItem('admintoken') ?? null,
    paymentshistory: (isJson(getItem('user')) ? JSON.parse(getItem('user'))?.payments : []) ?? [],
    balance: (isJson(getItem('user')) ? JSON.parse(getItem('user'))?.balance : 0) ?? 0,
    paid: (isJson(getItem('user')) ? JSON.parse(getItem('user'))?.paid : 0) ?? 0,
  }),
  actions: {
    login(payload) {
      return new Promise(async (resolve, reject) => {
        return loginService(payload)
          .then(res => {
            this.auth = true
            this.token = res?.success?.token
            this.user = res?.success?.user
            this.paymentshistory = res?.success?.user?.payments
            this.balance = res?.success?.user?.balance
            this.paid = res?.success?.user?.paid

            setItem('token', res?.success?.token)
            setItem('user', JSON.stringify(res?.success?.user))

            resolve(res)
          })
          .catch(err => {
            resolve(err)
          })
      })
    },
    logout() {
      return new Promise(async (resolve, reject) => {
        this.auth = false
        this.token = null
        this.user = null
        this.admintoken = null
        this.adminuser = null

        removeItem('token')
        removeItem('user')

        removeItem('admintoken')
        removeItem('adminuser')

        resolve(true)
      })
    },
    verify() {
      return new Promise(async (resolve, reject) => {
        return authService()
          .then(res => {
            resolve(res)
          })
          .catch(err => {
            reject(err)
          })
      })
    },
    update(payload) {
      return new Promise(async (resolve, reject) => {
        return authUpdateService(payload)
          .then(res => {
            this.user = res?.data
            setItem('user', JSON.stringify(res?.data))

            resolve(res)
          })
          .catch(err => {
            reject(err)
          })
      })
    },
  },
})

export default useAuthStore
