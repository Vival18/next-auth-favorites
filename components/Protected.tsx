import { redirect } from 'next/navigation'
import { getCurrentUser } from '@/lib/auth'

interface ProtectedProps {
  children: React.ReactNode
}

export default async function Protected({ children }: ProtectedProps) {
  const user = await getCurrentUser()

  if (!user) {
    redirect('/login')
  }

  return <>{children}</>
}