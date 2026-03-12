import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, ExternalLink } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { getPortfolioProjects } from "@/lib/actions"

export const metadata: Metadata = {
  title: "Portfólio",
  description: "Conheça os nossos casos de sucesso e projetos de marketing digital, desenvolvimento web e branding.",
}

// Demo projects for initial display
const demoProjects = [
  {
    id: "1",
    title: "TechStart - Rebranding Completo",
    slug: "techstart-rebranding",
    description: "Transformação completa da identidade visual e posicionamento de uma startup de tecnologia.",
    client: "TechStart",
    category: "Branding",
    image_url: null,
    results: "+250% reconhecimento de marca",
    technologies: ["Branding", "Design", "Estratégia"],
    featured: true,
  },
  {
    id: "2",
    title: "E-commerce GreenLife",
    slug: "greenlife-ecommerce",
    description: "Desenvolvimento de loja online e estratégia de marketing digital para produtos sustentáveis.",
    client: "GreenLife",
    category: "E-commerce",
    image_url: null,
    results: "+180% vendas online",
    technologies: ["E-commerce", "SEO", "Ads"],
    featured: true,
  },
  {
    id: "3",
    title: "Campanha Digital HealthPlus",
    slug: "healthplus-campanha",
    description: "Campanha integrada de marketing digital para clínica de saúde e bem-estar.",
    client: "HealthPlus",
    category: "Marketing Digital",
    image_url: null,
    results: "+320% leads qualificados",
    technologies: ["Google Ads", "Meta Ads", "Landing Pages"],
    featured: true,
  },
  {
    id: "4",
    title: "SEO para FinanceHub",
    slug: "financehub-seo",
    description: "Estratégia completa de SEO para portal de finanças pessoais com foco em conteúdo.",
    client: "FinanceHub",
    category: "SEO",
    image_url: null,
    results: "+400% tráfego orgânico",
    technologies: ["SEO", "Content Marketing", "Analytics"],
    featured: false,
  },
  {
    id: "5",
    title: "App FoodDelivery",
    slug: "fooddelivery-app",
    description: "Desenvolvimento de aplicação web para serviço de entrega de comida saudável.",
    client: "FoodDelivery",
    category: "Desenvolvimento",
    image_url: null,
    results: "+500% pedidos mensais",
    technologies: ["React", "Node.js", "UX/UI"],
    featured: false,
  },
  {
    id: "6",
    title: "Redes Sociais EcoStyle",
    slug: "ecostyle-social",
    description: "Gestão completa de redes sociais para marca de moda sustentável.",
    client: "EcoStyle",
    category: "Social Media",
    image_url: null,
    results: "+150% engagement",
    technologies: ["Instagram", "TikTok", "Content"],
    featured: false,
  },
]

export default async function PortfolioPage() {
  const dbProjects = await getPortfolioProjects()
  const projects = dbProjects.length > 0 ? dbProjects : demoProjects

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="pt-32 pb-20 lg:pt-40 lg:pb-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
              O Nosso <span className="text-primary">Portfólio</span>
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Conheça alguns dos projetos que desenvolvemos para os nossos clientes. 
              Cada caso representa uma história de sucesso e crescimento.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="pb-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <h2 className="text-2xl font-bold mb-8">Projetos em Destaque</h2>
          <div className="grid lg:grid-cols-3 gap-6">
            {projects.filter(p => p.featured).map((project) => (
              <Card key={project.id} className="group overflow-hidden hover:border-primary/50 transition-colors">
                <div className="aspect-video bg-gradient-to-br from-primary/20 to-secondary/20 relative">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-4xl font-bold text-primary/30">{project.client?.charAt(0)}</span>
                  </div>
                </div>
                <CardContent className="p-6">
                  <div className="flex flex-wrap gap-2 mb-3">
                    <Badge variant="secondary">{project.category}</Badge>
                  </div>
                  <h3 className="font-semibold text-lg mb-2 group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-4">{project.description}</p>
                  {project.results && (
                    <div className="text-sm font-medium text-primary">{project.results}</div>
                  )}
                  <div className="flex flex-wrap gap-1 mt-4">
                    {project.technologies?.map((tech) => (
                      <span key={tech} className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded">
                        {tech}
                      </span>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* All Projects */}
      <section className="py-20 bg-muted/30">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <h2 className="text-2xl font-bold mb-8">Todos os Projetos</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project) => (
              <Card key={project.id} className="group hover:border-primary/50 transition-colors">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <Badge variant="outline">{project.category}</Badge>
                    <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                  </div>
                  <h3 className="font-semibold mb-2 group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-3">{project.description}</p>
                  {project.client && (
                    <p className="text-xs text-muted-foreground">Cliente: {project.client}</p>
                  )}
                  {project.results && (
                    <p className="text-sm font-medium text-primary mt-2">{project.results}</p>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            Quer ser o nosso próximo caso de sucesso?
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto mb-8">
            Vamos conversar sobre como podemos ajudar o seu negócio a alcançar resultados extraordinários.
          </p>
          <Button asChild size="lg" className="gap-2">
            <Link href="/contacto">
              Iniciar Projeto
              <ArrowRight className="w-4 h-4" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  )
}
