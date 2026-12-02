import { createContext, useContext } from 'react'

export const ShoppingBagContext = createContext(null)

export default function useShoppingBag() {
  return useContext(ShoppingBagContext)
}
