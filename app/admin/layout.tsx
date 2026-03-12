import type { Metadata } from "next"

export const metadata: Metadata = {
  title: {
    default: "Admin Dashboard",
    template: "%s | NextEra Admin",
  },
  robots: {
    index: false,
    follow: false,
  },
}

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen bg-background">
      {children}
    </div>
  )
}
