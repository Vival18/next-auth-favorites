import { redirect } from 'next/navigation'
import { getCurrentUser } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import LogoutButton from '@/components/LogoutButton'
import FavoritesManager from '@/components/FavoritesManager'

export default async function Dashboard() {
  const user = await getCurrentUser()

  if (!user) {
    redirect('/login')
  }

  // Get user details and favorites
  const userData = await prisma.user.findUnique({
    where: { id: user.userId },
    include: {
      favorites: {
        orderBy: { createdAt: 'desc' },
      },
    },
  })

  if (!userData) {
    redirect('/login')
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto py-8 px-4">
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                Welcome, {userData.name}!
              </h1>
              <p className="text-gray-600">{userData.email}</p>
            </div>
            <LogoutButton />
          </div>

          <FavoritesManager initialFavorites={userData.favorites} />
        </div>
      </div>
    </div>
  )
}