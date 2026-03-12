import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, Calendar, Clock, User, Share2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { getBlogPost, getBlogPosts } from "@/lib/actions"
import { LeadForm } from "@/components/lead-form"

interface Props {
  params: Promise<{ slug: string }>
}

// Demo content for initial display
const demoContent = `
## Introdução

O marketing digital está em constante evolução, e manter-se atualizado com as últimas tendências é essencial para o sucesso do seu negócio. Neste artigo, vamos explorar as principais estratégias que estão a transformar o panorama digital.

## A Importância da Estratégia Digital

Uma estratégia digital bem definida é a base de qualquer campanha de marketing bem-sucedida. Sem ela, os seus esforços podem ser dispersos e ineficazes.

### Elementos-Chave de uma Boa Estratégia

1. **Definição clara de objetivos** - O que pretende alcançar?
2. **Conhecimento do público-alvo** - Quem são os seus clientes ideais?
3. **Análise da concorrência** - O que estão a fazer os seus competidores?
4. **Escolha dos canais certos** - Onde está o seu público?

## Tendências para Este Ano

### Inteligência Artificial

A IA está a revolucionar a forma como fazemos marketing. Desde chatbots até à personalização de conteúdo, as possibilidades são infinitas.

### Vídeo Marketing

O conteúdo em vídeo continua a dominar. Plataformas como TikTok e Instagram Reels são essenciais para alcançar audiências mais jovens.

### Marketing de Conteúdo

Conteúdo de qualidade continua a ser rei. Investir em blogs, podcasts e conteúdo educativo é fundamental.

## Conclusão

O sucesso no marketing digital requer adaptação constante e uma abordagem estratégica. Ao implementar estas tendências no seu negócio, estará bem posicionado para crescer.

---

*Precisa de ajuda com a sua estratégia de marketing digital? [Contacte-nos](/contacto) para uma consulta gratuita.*
`

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const post = await getBlogPost(slug)
  
  if (!post) {
    return {
      title: "Artigo não encontrado",
    }
  }

  return {
    title: post.title,
    description: post.excerpt,
  }
}

function formatDate(dateString: string) {
  return new Date(dateString).toLocaleDateString("pt-PT", {
    day: "numeric",
    month: "long",
    year: "numeric",
  })
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params
  let post = await getBlogPost(slug)

  // Use demo data if no post found
  if (!post) {
    // Check if it's a demo slug
    const demoSlugs = [
      "tendencias-marketing-digital-2026",
      "estrategia-seo-eficaz",
      "poder-posicionamento-marca",
      "google-ads-vs-meta-ads",
      "aumentar-conversao-website",
      "email-marketing-guia-iniciantes",
    ]
    
    if (!demoSlugs.includes(slug)) {
      notFound()
    }

    post = {
      id: "demo",
      title: slug.split("-").map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(" "),
      slug,
      excerpt: "Um artigo completo sobre este tema de marketing digital.",
      content: demoContent,
      image_url: null,
      author: "NextEra Team",
      category: "Marketing Digital",
      tags: ["marketing", "digital", "estratégia"],
      published: true,
      views: 500,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    }
  }

  const relatedPosts = await getBlogPosts(3)

  return (
    <div className="flex flex-col">
      {/* Header */}
      <section className="pt-32 pb-12 lg:pt-40">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <Link 
            href="/blog" 
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            Voltar ao Blog
          </Link>

          <Badge className="mb-4">{post.category}</Badge>
          
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-6 text-balance">
            {post.title}
          </h1>

          <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-8">
            <span className="flex items-center gap-1">
              <User className="w-4 h-4" />
              {post.author}
            </span>
            <span className="flex items-center gap-1">
              <Calendar className="w-4 h-4" />
              {formatDate(post.created_at)}
            </span>
            <span className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              5 min leitura
            </span>
          </div>

          {post.excerpt && (
            <p className="text-xl text-muted-foreground leading-relaxed">
              {post.excerpt}
            </p>
          )}
        </div>
      </section>

      {/* Content */}
      <section className="pb-20">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <div className="grid lg:grid-cols-[1fr_300px] gap-12">
            {/* Article Content */}
            <article className="prose prose-invert prose-green max-w-none">
              <div 
                className="text-foreground leading-relaxed space-y-4 [&>h2]:text-2xl [&>h2]:font-bold [&>h2]:mt-8 [&>h2]:mb-4 [&>h3]:text-xl [&>h3]:font-semibold [&>h3]:mt-6 [&>h3]:mb-3 [&>p]:text-muted-foreground [&>ul]:list-disc [&>ul]:pl-6 [&>ul]:space-y-2 [&>ol]:list-decimal [&>ol]:pl-6 [&>ol]:space-y-2 [&>blockquote]:border-l-4 [&>blockquote]:border-primary [&>blockquote]:pl-4 [&>blockquote]:italic"
                dangerouslySetInnerHTML={{ 
                  __html: post.content
                    .replace(/^## /gm, '<h2>')
                    .replace(/^### /gm, '<h3>')
                    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
                    .replace(/\*(.*?)\*/g, '<em>$1</em>')
                    .replace(/\n\n/g, '</p><p>')
                    .replace(/^1\. /gm, '<li>')
                    .replace(/^- /gm, '<li>')
                }}
              />

              {/* Tags */}
              {post.tags && post.tags.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-8 pt-8 border-t border-border">
                  {post.tags.map((tag: string) => (
                    <Badge key={tag} variant="outline">{tag}</Badge>
                  ))}
                </div>
              )}

              {/* Share */}
              <div className="flex items-center gap-4 mt-8">
                <span className="text-sm text-muted-foreground">Partilhar:</span>
                <Button variant="outline" size="sm" className="gap-2">
                  <Share2 className="w-4 h-4" />
                  Partilhar
                </Button>
              </div>
            </article>

            {/* Sidebar */}
            <aside className="space-y-8">
              {/* Lead Magnet */}
              <Card className="bg-primary/5 border-primary/20">
                <CardContent className="p-6">
                  <h3 className="font-semibold mb-2">Guia Gratuito</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    7 Estratégias para Dominar o Marketing Digital
                  </p>
                  <LeadForm 
                    source="blog_sidebar" 
                    leadMagnet="7-estrategias-marketing"
                    compact 
                  />
                </CardContent>
              </Card>

              {/* Related Posts */}
              {relatedPosts.length > 0 && (
                <div>
                  <h3 className="font-semibold mb-4">Artigos Relacionados</h3>
                  <div className="space-y-4">
                    {relatedPosts.slice(0, 3).map((relatedPost) => (
                      <Link 
                        key={relatedPost.id} 
                        href={`/blog/${relatedPost.slug}`}
                        className="block group"
                      >
                        <h4 className="text-sm font-medium group-hover:text-primary transition-colors line-clamp-2">
                          {relatedPost.title}
                        </h4>
                        <p className="text-xs text-muted-foreground mt-1">
                          {formatDate(relatedPost.created_at)}
                        </p>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </aside>
          </div>
        </div>
      </section>
    </div>
  )
}
