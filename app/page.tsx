import Link from 'next/link'
import { getCurrentUser } from '@/lib/auth'

export default async function Home() {
  const user = await getCurrentUser()
  
  // This won't show in browser console for server components
  // Let's add proper debugging instead
  console.log('Home page - User:', user)
  console.log('Home page - JWT Secret present:', !!process.env.JWT_SECRET)

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="max-w-md w-full space-y-8 p-8">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            Welcome to Next.js Auth
          </h1>
          <p className="text-gray-600 mb-8">
            A complete authentication system with favorites management
          </p>
          
          {user ? (
            <div className="space-y-4">
              <p className="text-lg">Hello, {user.email}!</p>
              <Link
                href="/dashboard"
                className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
              >
                Go to Dashboard
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              <Link
                href="/login"
                className="block bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors text-center"
              >
                Sign In
              </Link>
              <Link
                href="/register"
                className="block bg-gray-200 text-gray-800 px-6 py-3 rounded-lg hover:bg-gray-300 transition-colors text-center"
              >
                Sign Up
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}