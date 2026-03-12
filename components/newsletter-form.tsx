"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useToast } from "@/hooks/use-toast"
import { newsletter } from "@/lib/api"

interface NewsletterFormProps {
  className?: string
}

export function NewsletterForm({ className }: NewsletterFormProps) {
  const [email, setEmail] = useState("")
  const [loading, setLoading] = useState(false)
  const { toast } = useToast()

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)

    try {
      const result = await newsletter.subscribe(email)
      
      if (result.success) {
        toast({
          title: "Subscrito com sucesso!",
          description: "Obrigado por subscrever a nossa newsletter.",
        })
        setEmail("")
      } else {
        toast({
          title: "Erro",
          description: result.error || "Não foi possível subscrever. Tente novamente.",
          variant: "destructive",
        })
      }
    } catch {
      toast({
        title: "Erro",
        description: "Ocorreu um erro. Tente novamente.",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className={className}>
      <div className="flex gap-2">
        <Input
          type="email"
          placeholder="O seu email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="flex-1"
        />
        <Button type="submit" disabled={loading} size="sm">
          {loading ? "..." : "Subscrever"}
        </Button>
      </div>
    </form>
  )
}
