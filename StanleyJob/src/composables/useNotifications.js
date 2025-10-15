import { reactive } from "vue"

const state = reactive({
  list: []
})

export function useNotifications() {
  
  function add(notification) {
    const id = Date.now() + Math.random()
    state.list.push({ id, ...notification })
    setTimeout(() => remove(id), 5000) // 10 secondes
  }

  function remove(id) {
    const index = state.list.findIndex(n => n.id === id)
    if (index !== -1) state.list.splice(index, 1)
  }

  return { state, add, remove }
}
