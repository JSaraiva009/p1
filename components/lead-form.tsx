"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { useToast } from "@/hooks/use-toast"
import { leads } from "@/lib/api"

interface LeadFormProps {
  source?: string
  leadMagnet?: string
  className?: string
  compact?: boolean
}

export function LeadForm({ source = "website", leadMagnet, className, compact = false }: LeadFormProps) {
  const [loading, setLoading] = useState(false)
  const { toast } = useToast()

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)

    const formData = new FormData(e.currentTarget)
    const data = {
      name: formData.get("name") as string,
      email: formData.get("email") as string,
      phone: formData.get("phone") as string || undefined,
      company: formData.get("company") as string || undefined,
      message: formData.get("message") as string || undefined,
      source: leadMagnet ? `${source}_${leadMagnet}` : source,
    }

    try {
      const result = await leads.create(data)
      
      if (result.success) {
        toast({
          title: "Mensagem enviada!",
          description: "Entraremos em contacto brevemente.",
        })
        e.currentTarget.reset()
      } else {
        toast({
          title: "Erro",
          description: result.error || "Não foi possível enviar. Tente novamente.",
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

  if (compact) {
    return (
      <form onSubmit={handleSubmit} className={className}>
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Input name="name" placeholder="Nome *" required />
            </div>
            <div>
              <Input name="email" type="email" placeholder="Email *" required />
            </div>
          </div>
          <div>
            <Input name="phone" type="tel" placeholder="Telefone" />
          </div>
          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? "A enviar..." : "Receber Guia Gratuito"}
          </Button>
        </div>
      </form>
    )
  }

  return (
    <form onSubmit={handleSubmit} className={className}>
      <div className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="name">Nome *</Label>
            <Input id="name" name="name" placeholder="O seu nome" required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">Email *</Label>
            <Input id="email" name="email" type="email" placeholder="email@exemplo.com" required />
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="phone">Telefone</Label>
            <Input id="phone" name="phone" type="tel" placeholder="+351 900 000 000" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="company">Empresa</Label>
            <Input id="company" name="company" placeholder="Nome da empresa" />
          </div>
        </div>
        <div className="space-y-2">
          <Label htmlFor="message">Mensagem *</Label>
          <Textarea
            id="message"
            name="message"
            placeholder="Como podemos ajudar?"
            rows={4}
            required
          />
        </div>
        <Button type="submit" className="w-full" disabled={loading}>
          {loading ? "A enviar..." : "Enviar Mensagem"}
        </Button>
      </div>
    </form>
  )
}
