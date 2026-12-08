import { findProduct, maxQuantity } from './catalog'

const key = 'noir-maison-v1'

export function readStore() {
  try {
    const saved = JSON.parse(localStorage.getItem(key))
    if (saved && Array.isArray(saved.cart) && Array.isArray(saved.saved) && Array.isArray(saved.orders)) {
      return {
        cart: saved.cart.filter(({ id, quantity }) => findProduct(id) && Number.isInteger(quantity) && quantity > 0 && quantity <= maxQuantity),
        saved: saved.saved.filter(findProduct),
        orders: saved.orders,
      }
    }
  } catch {
    // A blocked or malformed store should still allow browsing.
  }
  return { cart: [], saved: [], orders: [] }
}

export function writeStore(state) {
  localStorage.setItem(key, JSON.stringify(state))
}

export function cartValue(cart) {
  return cart.reduce((total, { id, quantity }) => total + findProduct(id).price * quantity, 0)
}

export function changeQuantity(cart, id, quantity) {
  const next = cart.filter((item) => item.id !== id)
  if (quantity > 0) {
    const line = { id, quantity: Math.min(maxQuantity, quantity) }
    const index = cart.findIndex((item) => item.id === id)
    next.splice(index < 0 ? next.length : index, 0, line)
  }
  return next
}
