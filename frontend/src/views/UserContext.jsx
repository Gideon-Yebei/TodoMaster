import React, { createContext, useState } from 'react'

// Create the context
export const UserContext = createContext()

// Create a provider component
export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(null)

  const logout = () => {
    setUser(null)
  }

  return <UserContext.Provider value={{ user, logout }}>{children}</UserContext.Provider>
}
