// Simple localStorage-based auth (placeholder). Replace with real API later.
const KEY = 'glassroom_user'

export function signIn({ email, password }) {
  const user = JSON.parse(localStorage.getItem(KEY) || 'null')
  if (!user) throw new Error('User not found. Please sign up first.')
  if (user.email !== email || user.password !== password) {
    throw new Error('Invalid credentials')
  }
  localStorage.setItem(KEY, JSON.stringify({ ...user, authed: true }))
  return { ...user, authed: true }
}

export function signUp({ name, email, password }) {
  const user = { name, email, password, authed: true }
  localStorage.setItem(KEY, JSON.stringify(user))
  return user
}

export function getUser() {
  return JSON.parse(localStorage.getItem(KEY) || 'null')
}

export function signOut() {
  const user = getUser()
  if (user) {
    localStorage.setItem(KEY, JSON.stringify({ ...user, authed: false }))
  }
}
