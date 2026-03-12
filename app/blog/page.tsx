import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, Calendar, Clock, User } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { getBlogPosts } from "@/lib/actions"

export const metadata: Metadata = {
  title: "Blog",
  description: "Artigos, dicas e insights sobre marketing digital, SEO, estratégia e tecnologia.",
}

// Demo posts for initial display
const demoPosts = [
  {
    id: "1",
    title: "10 Tendências de Marketing Digital para 2026",
    slug: "tendencias-marketing-digital-2026",
    excerpt: "Descubra as principais tendências que vão dominar o marketing digital este ano e como preparar a sua estratégia.",
    content: "",
    image_url: null,
    author: "NextEra Team",
    category: "Marketing Digital",
    tags: ["tendências", "marketing", "2026"],
    published: true,
    views: 1250,
    created_at: "2026-02-15T10:00:00Z",
  },
  {
    id: "2",
    title: "Como Criar uma Estratégia de SEO Eficaz",
    slug: "estrategia-seo-eficaz",
    excerpt: "Um guia completo para desenvolver uma estratégia de SEO que traga resultados reais para o seu negócio.",
    content: "",
    image_url: null,
    author: "NextEra Team",
    category: "SEO",
    tags: ["SEO", "estratégia", "google"],
    published: true,
    views: 890,
    created_at: "2026-02-10T10:00:00Z",
  },
  {
    id: "3",
    title: "O Poder do Posicionamento de Marca",
    slug: "poder-posicionamento-marca",
    excerpt: "Entenda como um posicionamento de marca forte pode transformar o sucesso do seu negócio.",
    content: "",
    image_url: null,
    author: "NextEra Team",
    category: "Branding",
    tags: ["branding", "posicionamento", "estratégia"],
    published: true,
    views: 720,
    created_at: "2026-02-05T10:00:00Z",
  },
  {
    id: "4",
    title: "Google Ads vs Meta Ads: Qual Escolher?",
    slug: "google-ads-vs-meta-ads",
    excerpt: "Comparamos as duas principais plataformas de publicidade digital para ajudar na sua decisão.",
    content: "",
    image_url: null,
    author: "NextEra Team",
    category: "Publicidade",
    tags: ["google ads", "meta ads", "publicidade"],
    published: true,
    views: 1100,
    created_at: "2026-01-28T10:00:00Z",
  },
  {
    id: "5",
    title: "Como Aumentar a Conversão do Seu Website",
    slug: "aumentar-conversao-website",
    excerpt: "Técnicas comprovadas para transformar mais visitantes em clientes através do seu website.",
    content: "",
    image_url: null,
    author: "NextEra Team",
    category: "Conversão",
    tags: ["conversão", "website", "UX"],
    published: true,
    views: 650,
    created_at: "2026-01-20T10:00:00Z",
  },
  {
    id: "6",
    title: "Email Marketing: Guia Completo para Iniciantes",
    slug: "email-marketing-guia-iniciantes",
    excerpt: "Aprenda a criar campanhas de email marketing eficazes desde o zero.",
    content: "",
    image_url: null,
    author: "NextEra Team",
    category: "Email Marketing",
    tags: ["email", "marketing", "automação"],
    published: true,
    views: 480,
    created_at: "2026-01-15T10:00:00Z",
  },
]

function formatDate(dateString: string) {
  return new Date(dateString).toLocaleDateString("pt-PT", {
    day: "numeric",
    month: "long",
    year: "numeric",
  })
}

export default async function BlogPage() {
  const dbPosts = await getBlogPosts()
  const posts = dbPosts.length > 0 ? dbPosts : demoPosts

  const featuredPost = posts[0]
  const otherPosts = posts.slice(1)

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="pt-32 pb-20 lg:pt-40 lg:pb-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
              <span className="text-primary">Blog</span> NextEra
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Artigos, dicas e insights sobre marketing digital, SEO, estratégia 
              e tecnologia para impulsionar o seu negócio.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Post */}
      {featuredPost && (
        <section className="pb-20">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <Link href={`/blog/${featuredPost.slug}`}>
              <Card className="group overflow-hidden hover:border-primary/50 transition-colors">
                <div className="grid lg:grid-cols-2 gap-0">
                  <div className="aspect-video lg:aspect-auto bg-gradient-to-br from-primary/20 to-secondary/20 relative min-h-[300px]">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-6xl font-bold text-primary/30">Blog</span>
                    </div>
                  </div>
                  <CardContent className="p-8 flex flex-col justify-center">
                    <Badge className="w-fit mb-4">{featuredPost.category}</Badge>
                    <h2 className="text-2xl lg:text-3xl font-bold mb-4 group-hover:text-primary transition-colors">
                      {featuredPost.title}
                    </h2>
                    <p className="text-muted-foreground mb-6">{featuredPost.excerpt}</p>
                    <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <User className="w-4 h-4" />
                        {featuredPost.author}
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        {formatDate(featuredPost.created_at)}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        5 min leitura
                      </span>
                    </div>
                    <div className="mt-6 flex items-center gap-2 text-primary font-medium">
                      Ler artigo
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  </CardContent>
                </div>
              </Card>
            </Link>
          </div>
        </section>
      )}

      {/* All Posts */}
      <section className="py-20 bg-muted/30">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <h2 className="text-2xl font-bold mb-8">Todos os Artigos</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {otherPosts.map((post) => (
              <Link key={post.id} href={`/blog/${post.slug}`}>
                <Card className="group h-full hover:border-primary/50 transition-colors">
                  <div className="aspect-video bg-gradient-to-br from-primary/10 to-secondary/10 relative">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-2xl font-bold text-primary/20">{post.category?.charAt(0)}</span>
                    </div>
                  </div>
                  <CardContent className="p-6">
                    <Badge variant="secondary" className="mb-3">{post.category}</Badge>
                    <h3 className="font-semibold mb-2 group-hover:text-primary transition-colors line-clamp-2">
                      {post.title}
                    </h3>
                    <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{post.excerpt}</p>
                    <div className="flex items-center gap-3 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {formatDate(post.created_at)}
                      </span>
                      <span>{post.views} visualizações</span>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            Não perca nenhum artigo
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto mb-8">
            Subscreva a nossa newsletter e receba os melhores conteúdos sobre 
            marketing digital diretamente no seu email.
          </p>
          <Link 
            href="#newsletter" 
            className="inline-flex items-center gap-2 text-primary font-medium hover:underline"
          >
            Subscrever Newsletter
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  )
}
