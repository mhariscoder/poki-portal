import { getItem, setItem } from '@/helpers/local-storage'
import { vendorCreateService, vendorDestroyService, vendorListService, vendorLoginService, vendorShowService, vendorUpdateService, vendorUserCreateService, vendorUserDestroyService, vendorUserListService, vendorUserShowService, vendorUserUpdateService } from '@/services/vendor'
import { defineStore } from 'pinia'
import useAuthStore from '../auth'

const useVendorStore = defineStore('vendor', {
  state: () => ({
    data: [],
    vendor: {},
    vendorUser: {},
    datainfo: {},
  }),
  actions: {
    index(url, payload) {
      return new Promise(async (resolve, reject) => {
        return vendorListService(url, payload)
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
        return vendorCreateService(payload)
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
        return vendorShowService(id)
          .then(async res => {
            this.vendor = await res?.data
            resolve(res)
          })
          .catch(err => {
            reject(err)
          })
      })
    },
    update(id, payload) {
      return new Promise(async (resolve, reject) => {
        return vendorUpdateService(id, payload)
          .then(res => {
              
            resolve(res)
          })
          .catch(err => {
            reject(err)
          })
      })
    },
    destroy(id) {
      return new Promise(async (resolve, reject) => {
        return vendorDestroyService(id)
          .then(res => {
              
            resolve(res)
          })
          .catch(err => {
            reject(err)
          })
      })
    },
    login(vendor_id) {
      const authStore = useAuthStore()
      
      return new Promise(async (resolve, reject) => {
        return vendorLoginService(vendor_id)
          .then(async res => {
            // set prev token and user details
            authStore.admintoken = authStore.token
            authStore.adminuser = JSON.stringify(authStore.user)
            setItem('admintoken', authStore.token)
            setItem('adminuser',  JSON.stringify(authStore.user))

            authStore.auth = true
            authStore.token = res?.data?.token
            authStore.user = res?.data?.user
            setItem('token', res?.data?.token)
            setItem('user', JSON.stringify(res?.data?.user))

            resolve(res)
          })
          .catch(err => {
            reject(err)
          })
      })
    },
    logout() {
      const authStore = useAuthStore()
      
      authStore.auth = true
      authStore.token = getItem('admintoken')
      authStore.user = getItem('adminuser')
      setItem('token', getItem('admintoken'))
      setItem('user', getItem('adminuser'))
            
      // return new Promise(async (resolve, reject) => {
      //   return vendorLoginService(vendor_id)
      //     .then(async res => {
      //       // set prev token and user details
      //       setItem('admintoken', res?.data?.token)
      //       setItem('adminuser', res?.data?.user)

      //       authStore.auth = true
      //       authStore.token = res?.data?.token
      //       authStore.user = res?.data?.user

      //       setItem('token', res?.data?.token)
      //       setItem('user', JSON.stringify(res?.data?.user))

      //       resolve(res)
      //     })
      //     .catch(err => {
      //       reject(err)
      //     })
      // })
    },

    // vendor user actions
    userindex(url, payload) {
      return new Promise(async (resolve, reject) => {
        return vendorUserListService(url, payload)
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
    usercreate(payload) {
      return new Promise(async (resolve, reject) => {
        return vendorUserCreateService(payload)
          .then(res => {
            resolve(res)
          })
          .catch(err => {
            reject(err)
          })
      })
    },
    usershow(id) {
      return new Promise(async (resolve, reject) => {
        return vendorUserShowService(id)
          .then(async res => {
            this.vendorUser = await res?.data
            resolve(res)
          })
          .catch(err => {
            reject(err)
          })
      })
    },
    userupdate(id, payload) {
      return new Promise(async (resolve, reject) => {
        return vendorUserUpdateService(id, payload)
          .then(res => {
            resolve(res)
          })
          .catch(err => {
            reject(err)
          })
      })
    },
    userdestroy(id) {
      return new Promise(async (resolve, reject) => {
        return vendorUserDestroyService(id)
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

export default useVendorStore
