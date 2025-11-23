import { cookies } from 'next/headers'
import { verifyToken } from './jwt'

export async function getCurrentUser() {
  try {
    const cookieStore = cookies()
    const token = cookieStore.get('token')?.value

    console.log('getCurrentUser - Token present:', !!token)
    
    if (!token) {
      console.log('getCurrentUser - No token found')
      return null
    }

    console.log('getCurrentUser - Token length:', token.length)
    
    const user = await verifyToken(token) // Add await here
    console.log('getCurrentUser - User decoded:', user)
    
    return user
  } catch (error) {
    console.error('getCurrentUser - Error:', error)
    return null
  }
}

export async function setAuthToken(token: string) {
  const cookieStore = cookies()
  cookieStore.set('token', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 60 * 60 * 24 * 7,
    path: '/',
  })
}

export async function removeAuthToken() {
  const cookieStore = cookies()
  cookieStore.delete('token')
}