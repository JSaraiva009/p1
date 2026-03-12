import type { Metadata } from "next"
import Link from "next/link"
import { 
  ArrowRight, Target, Megaphone, Code, Search, BarChart3, 
  Palette, Share2, Mail, CheckCircle2 
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export const metadata: Metadata = {
  title: "Serviços",
  description: "Descubra os nossos serviços de posicionamento estratégico, marketing digital, desenvolvimento web e SEO.",
}

const services = [
  {
    id: "posicionamento",
    icon: Target,
    title: "Posicionamento Estratégico",
    description: "Definimos a posição única da sua marca no mercado para se destacar da concorrência.",
    features: [
      "Análise de mercado e concorrência",
      "Definição de proposta de valor única",
      "Estratégia de diferenciação",
      "Plano de posicionamento a longo prazo",
      "Workshops de alinhamento de equipa",
    ],
  },
  {
    id: "marketing",
    icon: Megaphone,
    title: "Marketing Digital",
    description: "Campanhas de alto impacto em múltiplos canais para maximizar o seu alcance e conversões.",
    features: [
      "Google Ads e Meta Ads",
      "Marketing de conteúdo",
      "Automação de marketing",
      "Lead generation",
      "Remarketing e retargeting",
    ],
  },
  {
    id: "desenvolvimento",
    icon: Code,
    title: "Desenvolvimento Web",
    description: "Websites e aplicações web de alta performance que convertem visitantes em clientes.",
    features: [
      "Websites institucionais",
      "E-commerce e lojas online",
      "Landing pages de conversão",
      "Aplicações web personalizadas",
      "Integrações e APIs",
    ],
  },
  {
    id: "seo",
    icon: Search,
    title: "SEO & Performance",
    description: "Otimização para motores de busca e performance web para aumentar a sua visibilidade orgânica.",
    features: [
      "Auditoria SEO completa",
      "Otimização on-page e off-page",
      "SEO técnico e velocidade",
      "Link building estratégico",
      "Monitorização e relatórios",
    ],
  },
  {
    id: "analytics",
    icon: BarChart3,
    title: "Analytics & Dados",
    description: "Transformamos dados em insights acionáveis para decisões de negócio mais inteligentes.",
    features: [
      "Configuração de Google Analytics 4",
      "Dashboards personalizados",
      "Análise de conversão",
      "Tracking avançado",
      "Relatórios de ROI",
    ],
  },
  {
    id: "branding",
    icon: Palette,
    title: "Branding & Design",
    description: "Criamos identidades visuais memoráveis que comunicam a essência da sua marca.",
    features: [
      "Identidade visual completa",
      "Design de logótipo",
      "Guidelines de marca",
      "Material gráfico",
      "Design de UX/UI",
    ],
  },
  {
    id: "social",
    icon: Share2,
    title: "Redes Sociais",
    description: "Gestão profissional das suas redes sociais para construir comunidade e engagement.",
    features: [
      "Estratégia de conteúdo",
      "Gestão de comunidade",
      "Criação de conteúdo",
      "Campanhas pagas",
      "Análise e otimização",
    ],
  },
  {
    id: "email",
    icon: Mail,
    title: "Email Marketing",
    description: "Campanhas de email que nutrem leads e fidelizam clientes com comunicação relevante.",
    features: [
      "Estratégia de email marketing",
      "Automação de sequências",
      "Design de templates",
      "Segmentação avançada",
      "Testes A/B e otimização",
    ],
  },
]

const process = [
  {
    step: "01",
    title: "Descoberta",
    description: "Analisamos o seu negócio, mercado e objetivos para criar uma base sólida.",
  },
  {
    step: "02",
    title: "Estratégia",
    description: "Desenvolvemos um plano personalizado alinhado com os seus objetivos de negócio.",
  },
  {
    step: "03",
    title: "Execução",
    description: "Implementamos a estratégia com excelência e atenção a cada detalhe.",
  },
  {
    step: "04",
    title: "Otimização",
    description: "Monitorizamos, analisamos e otimizamos continuamente para maximizar resultados.",
  },
]

export default function ServicosPage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="pt-32 pb-20 lg:pt-40 lg:pb-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
              Os Nossos <span className="text-primary">Serviços</span>
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Oferecemos soluções completas de marketing digital e tecnologia para 
              impulsionar o crescimento do seu negócio. Cada serviço é personalizado 
              às suas necessidades específicas.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-muted/30">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            {services.map((service) => (
              <Card key={service.id} id={service.id} className="scroll-mt-32">
                <CardHeader>
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                      <service.icon className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <CardTitle className="text-xl">{service.title}</CardTitle>
                      <p className="text-muted-foreground mt-2">{service.description}</p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-1" />
                        <span className="text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              O Nosso <span className="text-primary">Processo</span>
            </h2>
            <p className="text-muted-foreground">
              Uma metodologia comprovada para entregar resultados consistentes.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {process.map((item, index) => (
              <div key={item.step} className="relative">
                <div className="text-5xl font-bold text-primary/20 mb-4">{item.step}</div>
                <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.description}</p>
                {index < process.length - 1 && (
                  <div className="hidden lg:block absolute top-8 left-full w-full">
                    <ArrowRight className="w-6 h-6 text-primary/30 -ml-3" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-muted/30">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <Card className="bg-gradient-to-br from-primary/10 to-secondary/10 border-primary/20">
            <CardContent className="p-8 lg:p-12 text-center">
              <h2 className="text-3xl lg:text-4xl font-bold mb-4">
                Precisa de um serviço personalizado?
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto mb-8">
                Cada negócio é único. Contacte-nos para discutir as suas necessidades 
                específicas e criar uma solução à medida.
              </p>
              <Button asChild size="lg" className="gap-2">
                <Link href="/contacto">
                  Pedir Proposta
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  )
}
