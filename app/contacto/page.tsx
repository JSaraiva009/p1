import type { Metadata } from "next"
import { MapPin, Phone, Mail, Clock, MessageCircle } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { LeadForm } from "@/components/lead-form"

export const metadata: Metadata = {
  title: "Contacto",
  description: "Entre em contacto com a NextEra. Estamos prontos para ajudar o seu negócio a crescer.",
}

const contactInfo = [
  {
    icon: MapPin,
    title: "Morada",
    details: ["Avenida da Liberdade, 110", "1250-146 Lisboa, Portugal"],
  },
  {
    icon: Phone,
    title: "Telefone",
    details: ["+351 210 000 000", "+351 910 000 000"],
  },
  {
    icon: Mail,
    title: "Email",
    details: ["info@nextera.pt", "suporte@nextera.pt"],
  },
  {
    icon: Clock,
    title: "Horário",
    details: ["Segunda a Sexta: 9h - 18h", "Sábado: 9h - 13h"],
  },
]

export default function ContactoPage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="pt-32 pb-20 lg:pt-40 lg:pb-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
              Fale <span className="text-primary">Connosco</span>
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Estamos prontos para ouvir as suas necessidades e ajudar o seu negócio 
              a alcançar novos patamares de sucesso. Entre em contacto connosco.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="pb-20 lg:pb-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <Card className="border-primary/20">
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold mb-2">Envie-nos uma mensagem</h2>
                <p className="text-muted-foreground mb-6">
                  Preencha o formulário e entraremos em contacto brevemente.
                </p>
                <LeadForm source="contact_page" />
              </CardContent>
            </Card>

            {/* Contact Information */}
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold mb-2">Informações de Contacto</h2>
                <p className="text-muted-foreground">
                  Pode também contactar-nos diretamente através dos seguintes meios.
                </p>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                {contactInfo.map((info) => (
                  <Card key={info.title}>
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                          <info.icon className="w-5 h-5 text-primary" />
                        </div>
                        <div>
                          <h3 className="font-semibold mb-1">{info.title}</h3>
                          {info.details.map((detail) => (
                            <p key={detail} className="text-sm text-muted-foreground">
                              {detail}
                            </p>
                          ))}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* WhatsApp CTA */}
              <Card className="bg-[#25D366]/10 border-[#25D366]/30">
                <CardContent className="p-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-[#25D366] flex items-center justify-center">
                      <MessageCircle className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold">Prefere WhatsApp?</h3>
                      <p className="text-sm text-muted-foreground">
                        Envie-nos uma mensagem diretamente pelo WhatsApp para uma resposta mais rápida.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Map Placeholder */}
              <Card>
                <CardContent className="p-0">
                  <div className="aspect-video bg-gradient-to-br from-primary/10 to-secondary/10 rounded-lg flex items-center justify-center">
                    <div className="text-center">
                      <MapPin className="w-12 h-12 text-primary/50 mx-auto mb-2" />
                      <p className="text-sm text-muted-foreground">Lisboa, Portugal</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-muted/30">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl font-bold mb-4">Perguntas Frequentes</h2>
            <p className="text-muted-foreground">
              Respostas às perguntas mais comuns sobre os nossos serviços.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            <Card>
              <CardContent className="p-6">
                <h3 className="font-semibold mb-2">Quanto tempo demora um projeto?</h3>
                <p className="text-sm text-muted-foreground">
                  O tempo varia conforme a complexidade. Um website pode demorar 4-8 semanas, 
                  enquanto uma estratégia de marketing é um processo contínuo.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <h3 className="font-semibold mb-2">Qual é o investimento mínimo?</h3>
                <p className="text-sm text-muted-foreground">
                  Cada projeto é personalizado. Contacte-nos para uma proposta adaptada 
                  às suas necessidades e orçamento.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <h3 className="font-semibold mb-2">Trabalham com empresas de qualquer dimensão?</h3>
                <p className="text-sm text-muted-foreground">
                  Sim, trabalhamos com startups, PMEs e grandes empresas. 
                  Adaptamos as nossas soluções a cada realidade.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <h3 className="font-semibold mb-2">Oferecem suporte pós-projeto?</h3>
                <p className="text-sm text-muted-foreground">
                  Absolutamente. Oferecemos planos de manutenção e suporte contínuo 
                  para garantir o sucesso a longo prazo.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  )
}
