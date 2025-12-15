const setItem = (key, item) => {
  return localStorage.setItem(key, item)
}

const getItem = item => {
  return localStorage.getItem(item)
}

const removeItem = key => {
  return localStorage.removeItem(key)
}

const clearItem = () => {
  return localStorage.clear()
}

export { clearItem, getItem, removeItem, setItem }
