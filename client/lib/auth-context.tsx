// 'use client'

// import React, { createContext, useContext, useState, useEffect } from 'react'
// import { RegisterData, User, UserRole, mockUsers } from './mock-data'

// interface AuthContextType {
//   user: User | null
//   isLoading: boolean
//   login: (email: string, password: string) => Promise<void>
//   register:(data:RegisterData) => Promise<void>
//   logout: () => void
//   isAuthenticated: boolean
// }

// const AuthContext = createContext<AuthContextType | undefined>(undefined)

// export function AuthProvider({ children }: { children: React.ReactNode }) {
//   const [user, setUser] = useState<User | null>(null)
//   const [isLoading, setIsLoading] = useState(true)

//   // Initialize user from localStorage
//   useEffect(() => {
//     const storedUser = localStorage.getItem('orbgnost_user')
//     if (storedUser) {
//       try {
//         setUser(JSON.parse(storedUser))
//       } catch (e) {
//         console.error('Failed to parse stored user:', e)
//       }
//     }
//     setIsLoading(false)
//   }, [])

//    const register = async (data:RegisterData) => {
//     setIsLoading(true)
//     try {

//       await new Promise((resolve) => setTimeout(resolve, 800))

//       const existingUser = mockUsers.find((u) => u.email === data.email)
//       if (existingUser) {
//         throw new Error('Email already registered')
//       }

//       const storedUsers = localStorage.getItem('orbgnost_all_users')
//       const allUsers = storedUsers ? JSON.parse(storedUsers) : [...mockUsers]

//       // Create new user
//       const newUser: User = {
//         id: `user_${Date.now()}`, // Generate unique ID
//         name: data.name,
//         email: data.email,
//         role: 'staff' as UserRole, // Default role for new registrations
//         company: data.companyName,
//         location: `${data.city}, ${data.state}, ${data.country}`,
//         avatar: `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(data.name)}`,
//         workspace_id: `ws_${Date.now()}`,
//         created_at: new Date().toISOString(),
//       }

//       // Add to users list
//       allUsers.push(newUser)
//       localStorage.setItem('orbgnost_all_users', JSON.stringify(allUsers))

//       // Set as current user
//       setUser(newUser)
//       localStorage.setItem('orbgnost_user', JSON.stringify(newUser))
//     } catch (error) {
//       throw error
//     } finally {
//       setIsLoading(false)
//     }
//   }

//   const login = async (email: string, password: string) => {
//     setIsLoading(true)
//     try {

//       await new Promise((resolve) => setTimeout(resolve, 500))

//       const foundUser = mockUsers.find((u) => u.email === email)
//       if (foundUser) {
//         setUser(foundUser)
//         localStorage.setItem('orbgnost_user', JSON.stringify(foundUser))
//       } else {
//         throw new Error('User not found')
//       }
//     } finally {
//       setIsLoading(false)
//     }
//   }

//   const logout = () => {
//     setUser(null)
//     localStorage.removeItem('orbgnost_user')
//   }

//   return (
//     <AuthContext.Provider
//       value={{
//         user,
//         register,

//         isLoading,
//         login,
//         logout,
//         isAuthenticated: !!user,
//       }}
//     >
//       {children}
//     </AuthContext.Provider>
//   )
// }

// export function useAuth() {
//   const context = useContext(AuthContext)
//   if (context === undefined) {
//     throw new Error('useAuth must be used within AuthProvider')
//   }
//   return context
// }
