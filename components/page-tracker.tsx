"use client"

import { useEffect, useRef } from "react"
import { usePathname } from "next/navigation"
import { analytics } from "@/lib/api"

// Generate a session ID that persists across page navigations
function getSessionId() {
  if (typeof window === 'undefined') return ''
  
  let sessionId = sessionStorage.getItem('nextera_session_id')
  if (!sessionId) {
    sessionId = `${Date.now()}-${Math.random().toString(36).substring(2, 9)}`
    sessionStorage.setItem('nextera_session_id', sessionId)
  }
  return sessionId
}

export function PageTracker() {
  const pathname = usePathname()
  const tracked = useRef<string | null>(null)

  useEffect(() => {
    // Prevent duplicate tracking on same path
    if (tracked.current === pathname) return
    tracked.current = pathname

    // Track page view
    const referrer = document.referrer || undefined
    const sessionId = getSessionId()
    
    analytics.trackPageView({
      page_url: pathname,
      page_title: document.title,
      referrer,
      session_id: sessionId,
    }).catch(console.error)
  }, [pathname])

  return null
}
