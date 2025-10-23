'use client'
import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from './providers/AuthProvider'

export default function HomePage() {
  const { user, loading } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!loading) {
      if (user) router.replace('/products')
      else router.replace('/auth/login')
    }
  }, [user, loading])

  return (
    <main style={{ padding: 24 }}>
      <h3>Loading...</h3>
    </main>
  )
}
