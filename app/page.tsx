import Link from "next/link"
import { ArrowRight, Zap, Target, TrendingUp, BarChart3, Users, Rocket, CheckCircle2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { LeadForm } from "@/components/lead-form"

const services = [
  {
    icon: Target,
    title: "Posicionamento Estratégico",
    description: "Definimos a sua posição única no mercado para se destacar da concorrência.",
  },
  {
    icon: Zap,
    title: "Marketing Digital",
    description: "Campanhas de alto impacto que geram resultados mensuráveis.",
  },
  {
    icon: TrendingUp,
    title: "SEO & Performance",
    description: "Otimização para motores de busca e performance web de topo.",
  },
  {
    icon: BarChart3,
    title: "Analytics & Dados",
    description: "Decisões baseadas em dados para maximizar o seu ROI.",
  },
]

const stats = [
  { value: "150+", label: "Projetos Entregues" },
  { value: "98%", label: "Clientes Satisfeitos" },
  { value: "3x", label: "Crescimento Médio" },
  { value: "24/7", label: "Suporte Dedicado" },
]

const features = [
  "Estratégia personalizada para o seu negócio",
  "Equipa especializada em marketing digital",
  "Resultados mensuráveis e transparentes",
  "Tecnologia de ponta",
  "Relatórios detalhados mensais",
  "Suporte contínuo e consultoria",
]

export default function HomePage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/20 via-background to-background" />
        <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/10 text-primary text-sm font-medium">
                <Rocket className="w-4 h-4" />
                <span>Transformação Digital de Alto Impacto</span>
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-balance">
                Posicione a sua marca para o{" "}
                <span className="text-primary">sucesso digital</span>
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed max-w-xl">
                Somos especialistas em posicionamento estratégico, tecnologia e marketing digital. 
                Transformamos a sua presença online em resultados reais e mensuráveis.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button asChild size="lg" className="gap-2">
                  <Link href="/contacto">
                    Começar Agora
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <Link href="/portfolio">Ver Portfólio</Link>
                </Button>
              </div>
            </div>

            {/* Lead Magnet Card */}
            <Card className="bg-card/50 backdrop-blur border-primary/20">
              <CardContent className="p-6 lg:p-8">
                <div className="space-y-4">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/20 text-primary text-xs font-medium">
                    Guia Gratuito
                  </div>
                  <h3 className="text-xl font-bold">
                    7 Estratégias para Dominar o Marketing Digital em 2026
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Descubra as táticas que as empresas de sucesso estão a usar para crescer online.
                  </p>
                  <LeadForm 
                    source="homepage_lead_magnet" 
                    leadMagnet="7-estrategias-marketing-2026"
                    compact 
                  />
                  <p className="text-xs text-muted-foreground text-center">
                    Ao submeter, concorda com a nossa política de privacidade.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 border-y border-border bg-muted/30">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl lg:text-4xl font-bold text-primary">{stat.value}</div>
                <div className="mt-2 text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Serviços que <span className="text-primary">impulsionam</span> resultados
            </h2>
            <p className="text-muted-foreground">
              Oferecemos soluções completas de marketing digital e posicionamento estratégico 
              para empresas que querem crescer.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service) => (
              <Card key={service.title} className="group hover:border-primary/50 transition-colors">
                <CardContent className="p-6">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                    <service.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-semibold mb-2">{service.title}</h3>
                  <p className="text-sm text-muted-foreground">{service.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button asChild variant="outline" className="gap-2">
              <Link href="/servicos">
                Ver Todos os Serviços
                <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 lg:py-32 bg-muted/30">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold mb-6">
                Porquê escolher a <span className="text-primary">NextEra</span>?
              </h2>
              <p className="text-muted-foreground mb-8">
                Com anos de experiência no mercado digital, combinamos estratégia, 
                criatividade e tecnologia para entregar resultados excepcionais.
              </p>
              <div className="grid sm:grid-cols-2 gap-4">
                {features.map((feature) => (
                  <div key={feature} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                    <span className="text-sm">{feature}</span>
                  </div>
                ))}
              </div>
              <div className="mt-8">
                <Button asChild className="gap-2">
                  <Link href="/sobre">
                    Conhecer a Equipa
                    <Users className="w-4 h-4" />
                  </Link>
                </Button>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-2xl bg-gradient-to-br from-primary/20 to-secondary/20 p-8 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-6xl lg:text-8xl font-bold text-primary mb-4">10+</div>
                  <div className="text-xl font-semibold">Anos de Experiência</div>
                  <div className="text-muted-foreground mt-2">em Marketing Digital</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <Card className="bg-gradient-to-br from-primary/10 to-secondary/10 border-primary/20">
            <CardContent className="p-8 lg:p-12 text-center">
              <h2 className="text-3xl lg:text-4xl font-bold mb-4">
                Pronto para transformar o seu negócio?
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto mb-8">
                Agende uma consulta gratuita e descubra como podemos ajudar a sua empresa 
                a alcançar novos patamares de sucesso digital.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Button asChild size="lg" className="gap-2">
                  <Link href="/contacto">
                    Agendar Consulta Gratuita
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <Link href="/portfolio">Ver Casos de Sucesso</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  )
}
