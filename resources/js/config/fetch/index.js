import store from '@/store'
import { toast } from 'vue3-toastify'
import 'vue3-toastify/dist/index.css'

let fetchUrl = null

const fetchInstance = (url, method, payload = {}) => {
  return new Promise(async (resolve, reject) => {
    const authStore = store.useAuthStore()

    let option = {
      method: method,
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${authStore.token}`,
      },
    }

    if(method === 'POST' || method === 'PUT' || method === 'PATCH' || method === 'DELETE') {
      option = { ...option, ...{ body: JSON.stringify(payload) } }
    }
    else if(method === 'GET') {
      if (Object.keys(payload).length > 0) {
        const queryString = Object.keys(payload)
          .map(key => `${encodeURIComponent(key)}=${encodeURIComponent(payload[key])}`)
          .join('&')

        if(url) url = url + (url.includes('?') ? '&' : '?') + queryString
      }
    }

    if(url && url !== fetchUrl) {
      await fetch(url, option).then(async res => {
        fetchUrl = await res?.url

        const response = await res.json()
        
        if(res.ok) {
          if(response?.success?.toast) {
            toast.success(response?.success?.message, { theme: 'colored', autoClose: 1000 })
          }
          else if(response?.toast) {
            toast.success(response?.message, { theme: 'colored', autoClose: 1000 })
          }
          resolve(response)
        }
        else throw response
      }).catch(async err => {
        if(typeof err?.error === 'string' || typeof err?.message === 'string')
          toast.error(err?.error ?? err?.message, { theme: 'colored', autoClose: 1000 })

        if(typeof err?.error === 'object')
          for (const key in err?.error) {
            if (Object.hasOwnProperty.call(err?.error, key)) {
              const element = err?.error[key]

              toast.error(element, { theme: 'colored', autoClose: 1000 })
            }
          }
        
        reject(err)
      })
    }
  })
}

export default fetchInstance
