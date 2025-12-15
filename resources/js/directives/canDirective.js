export default {
  bind(el, binding, vnode) {
    const storedPermissions = JSON.parse(localStorage.getItem('permissions'))

    console.log('Stored permissions:', storedPermissions)

    if (!storedPermissions || !storedPermissions.includes(binding.value)) {
      el.style.display = 'none'
    }
  },
}
