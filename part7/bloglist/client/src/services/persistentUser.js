const key = 'loggedBlogappUser'

const getUser = () => {
  const savedUser = window.localStorage.getItem(key)
  return savedUser ? JSON.parse(savedUser) : null
}

const saveUser = (user) => {
  window.localStorage.setItem(key, JSON.stringify(user))
}

const removeUser = () => {
  window.localStorage.removeItem(key)
}

export default { getUser, saveUser, removeUser }
