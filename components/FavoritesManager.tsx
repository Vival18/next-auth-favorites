'use client'

import { useState } from 'react'

interface Favorite {
  id: string
  content: string
  createdAt: string
}

interface FavoritesManagerProps {
  initialFavorites: Favorite[]
}

export default function FavoritesManager({ initialFavorites }: FavoritesManagerProps) {
  const [favorites, setFavorites] = useState<Favorite[]>(initialFavorites)
  const [newFavorite, setNewFavorite] = useState('')
  const [loading, setLoading] = useState(false)

  const addFavorite = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!newFavorite.trim()) return

    setLoading(true)
    try {
      const response = await fetch('/api/favorites', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ content: newFavorite }),
      })

      if (response.ok) {
        const favorite = await response.json()
        setFavorites([favorite, ...favorites])
        setNewFavorite('')
      }
    } catch (error) {
      console.error('Error adding favorite:', error)
    } finally {
      setLoading(false)
    }
  }

  const deleteFavorite = async (id: string) => {
    try {
      const response = await fetch(`/api/favorites?id=${id}`, {
        method: 'DELETE',
      })

      if (response.ok) {
        setFavorites(favorites.filter(fav => fav.id !== id))
      }
    } catch (error) {
      console.error('Error deleting favorite:', error)
    }
  }

  return (
    <div className="space-y-6">
      <form onSubmit={addFavorite} className="flex gap-4">
        <input
          type="text"
          value={newFavorite}
          onChange={(e) => setNewFavorite(e.target.value)}
          placeholder="Add a new favorite item..."
          className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          type="submit"
          disabled={loading || !newFavorite.trim()}
          className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? 'Adding...' : 'Add'}
        </button>
      </form>

      <div className="space-y-3">
        <h2 className="text-xl font-semibold text-gray-900">Your Favorites</h2>
        {favorites.length === 0 ? (
          <p className="text-gray-500">No favorites yet. Add your first one!</p>
        ) : (
          <div className="space-y-2">
            {favorites.map((favorite) => (
              <div
                key={favorite.id}
                className="flex justify-between items-center p-4 bg-gray-50 rounded-lg"
              >
                <span className="text-gray-800">{favorite.content}</span>
                <button
                  onClick={() => deleteFavorite(favorite.id)}
                  className="text-red-600 hover:text-red-800 font-medium"
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}