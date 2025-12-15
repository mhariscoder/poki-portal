import { moduleAllService, moduleCreateService, moduleDestroyService, moduleListService, moduleShowService, moduleUpdateService } from '@/services/module'
import { defineStore } from 'pinia'



const useModuleStore = defineStore('module', {
  state: () => ({
    data: [],
    allModules: [],
    module: {},
    moduleUser: {},
    datainfo: {},
  }),
  actions: {
    all(url, payload) {
      return new Promise(async (resolve, reject) => {
        return moduleAllService(url, payload)
          .then(async res => {
            this.allModules = await res?.data
            resolve(res)
          })
          .catch(err => {
            reject(err)
          })
      })
    },
    index(url, payload) {
      return new Promise(async (resolve, reject) => {
        return moduleListService(url, payload)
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
        return moduleCreateService(payload)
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
        return moduleShowService(id)
          .then(async res => {
            this.module = await res?.data
            resolve(res)
          })
          .catch(err => {
            reject(err)
          })
      })
    },
    update(id, payload) {
      return new Promise(async (resolve, reject) => {
        return moduleUpdateService(id, payload)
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
        return moduleDestroyService(id)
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

export default useModuleStore
