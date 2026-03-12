import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, Award, Target, Users, Lightbulb, Heart, Zap } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

export const metadata: Metadata = {
  title: "Sobre Nós",
  description: "Conheça a NextEra - especialistas em posicionamento estratégico, tecnologia e marketing digital de alto impacto.",
}

const values = [
  {
    icon: Target,
    title: "Foco em Resultados",
    description: "Cada estratégia é desenhada com objetivos mensuráveis e ROI em mente.",
  },
  {
    icon: Lightbulb,
    title: "Inovação Constante",
    description: "Mantemo-nos à frente das tendências para oferecer soluções de vanguarda.",
  },
  {
    icon: Heart,
    title: "Compromisso Total",
    description: "Tratamos cada projeto como se fosse nosso, com dedicação e paixão.",
  },
  {
    icon: Zap,
    title: "Agilidade",
    description: "Respondemos rapidamente às mudanças do mercado e às necessidades dos clientes.",
  },
]

const team = [
  {
    name: "Délcio Fernandes",
    role: "CEO & Estrategista",
    bio: "15 anos de experiência em marketing estratégico e transformação digital.",
  },
  {
    name: "Carlos Isaac",
    role: "Director de Tecnologia",
    bio: "Especialista em desenvolvimento web e arquitectura de sistemas.",
  },
  {
    name: "Stélvia Saraiva",
    role: "Directora de Marketing",
    bio: "Expert em campanhas digitais e growth marketing.",
  },
  {
    name: "Joaquim Saraiva",
    role: "COO & Gestor de Projetos",
    bio: "Especialista em gestão de projetos e operações empresariais",
  },
]

const milestones = [
  { year: "2014", event: "Fundação da NextEra" },
  { year: "2016", event: "Expansão para mercado internacional" },
  { year: "2018", event: "100º cliente conquistado" },
  { year: "2020", event: "Lançamento de serviços de IA" },
  { year: "2022", event: "Reconhecimento como Top Agency" },
  { year: "2024", event: "150+ projetos entregues" },
]

export default function SobrePage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="pt-32 pb-20 lg:pt-40 lg:pb-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
              Somos a <span className="text-primary">NextEra</span>
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Uma agência de marketing digital e tecnologia focada em ajudar empresas 
              a alcançar o seu potencial máximo no mundo digital. Combinamos estratégia, 
              criatividade e tecnologia de ponta para criar resultados extraordinários.
            </p>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 bg-muted/30">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            <Card className="bg-card border-primary/20">
              <CardContent className="p-8">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-6">
                  <Target className="w-6 h-6 text-primary" />
                </div>
                <h2 className="text-2xl font-bold mb-4">A Nossa Missão</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Capacitar empresas com estratégias digitais inovadoras que geram 
                  crescimento sustentável e resultados mensuráveis. Acreditamos que 
                  cada negócio merece uma presença digital de excelência.
                </p>
              </CardContent>
            </Card>
            <Card className="bg-card border-primary/20">
              <CardContent className="p-8">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-6">
                  <Award className="w-6 h-6 text-primary" />
                </div>
                <h2 className="text-2xl font-bold mb-4">A Nossa Visão</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Ser a agência de referência em Portugal e na Europa para empresas 
                  que procuram transformação digital de alto impacto. Queremos ser 
                  parceiros de longo prazo no sucesso dos nossos clientes.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Os Nossos <span className="text-primary">Valores</span>
            </h2>
            <p className="text-muted-foreground">
              Os princípios que guiam todas as nossas decisões e relacionamentos.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value) => (
              <Card key={value.title} className="text-center">
                <CardContent className="p-6">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    <value.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-semibold mb-2">{value.title}</h3>
                  <p className="text-sm text-muted-foreground">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 lg:py-32 bg-muted/30">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              A Nossa <span className="text-primary">Equipa</span>
            </h2>
            <p className="text-muted-foreground">
              Profissionais apaixonados por criar soluções digitais excepcionais.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member) => (
              <Card key={member.name}>
                <CardContent className="p-6 text-center">
                  <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center mx-auto mb-4">
                    <Users className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="font-semibold">{member.name}</h3>
                  <p className="text-sm text-primary mb-2">{member.role}</p>
                  <p className="text-sm text-muted-foreground">{member.bio}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-20 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              A Nossa <span className="text-primary">História</span>
            </h2>
            <p className="text-muted-foreground">
              Uma jornada de crescimento e conquistas ao longo dos anos.
            </p>
          </div>

          <div className="max-w-3xl mx-auto">
            <div className="space-y-8">
              {milestones.map((milestone, index) => (
                <div key={milestone.year} className="flex gap-6">
                  <div className="flex flex-col items-center">
                    <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold">
                      {milestone.year.slice(2)}
                    </div>
                    {index < milestones.length - 1 && (
                      <div className="w-px h-full bg-border mt-2" />
                    )}
                  </div>
                  <div className="pb-8">
                    <div className="text-sm text-primary font-medium">{milestone.year}</div>
                    <div className="font-semibold">{milestone.event}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-muted/30">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            Quer fazer parte da nossa história?
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto mb-8">
            Entre em contacto connosco e descubra como podemos ajudar o seu negócio a crescer.
          </p>
          <Button asChild size="lg" className="gap-2">
            <Link href="/contacto">
              Fale Connosco
              <ArrowRight className="w-4 h-4" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  )
}
