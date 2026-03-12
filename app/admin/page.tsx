'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { AdminDashboardPanel } from '@/components/admin/dashboard-panel'

export default function AdminPage() {
  const [token, setToken] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    const storedToken = localStorage.getItem('nextera_admin_token')
    if (!storedToken) {
      router.push('/admin/login')
    } else {
      setToken(storedToken)
      setIsLoading(false)
    }
  }, [router])

  const handleLogout = () => {
    localStorage.removeItem('nextera_admin_token')
    localStorage.removeItem('nextera_admin_user')
    router.push('/admin/login')
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
      </div>
    )
  }

  if (!token) return null

  return <AdminDashboardPanel token={token} onLogout={handleLogout} />
}
