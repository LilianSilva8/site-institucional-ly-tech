"use client"

import { ShoppingCart, Building2, Link2, ArrowRight } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"
import { Button } from "@/components/ui/button"

const services = [
  {
    icon: ShoppingCart,
    title: "E-commerce",
    description: "Lojas virtuais completas e otimizadas para vender mais. Integração com meios de pagamento, gestão de estoque e muito mais.",
    features: ["Checkout otimizado", "Gestão de produtos", "Integrações de pagamento", "Painel administrativo"],
    color: "primary",
  },
  {
    icon: Building2,
    title: "Sites Institucionais",
    description: "Presença digital profissional para sua empresa. Design moderno, responsivo e otimizado para mecanismos de busca.",
    features: ["Design personalizado", "SEO otimizado", "Formulários de contato", "Totalmente responsivo"],
    color: "secondary",
  },
  {
    icon: Link2,
    title: "Link na Bio",
    description: "Ferramenta personalizada para agregar todos os seus links importantes em uma única página profissional.",
    features: ["Design customizável", "Análise de cliques", "Links ilimitados", "Domínio próprio"],
    color: "accent",
  },
]

export function Services() {
  return (
    <section id="servicos" className="py-24 lg:py-32 bg-muted/30">
      <div className="container mx-auto px-4 lg:px-8">
        <div data-reveal className="text-center mb-16">
          <span className="text-primary font-medium text-sm uppercase tracking-wider">Nossos Serviços</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-4 mb-6 text-balance">
            Soluções completas para sua presença digital
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Desenvolvemos projetos sob medida para atender às necessidades específicas do seu negócio.
          </p>
        </div>

        <div data-stagger className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <Card 
              key={service.title} 
              className="bg-card border-border hover:border-primary/50 transition-all duration-300 group"
            >
              <CardHeader>
                <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-4 ${
                  service.color === "primary" ? "bg-primary/10 text-primary" :
                  service.color === "secondary" ? "bg-secondary/10 text-secondary" :
                  "bg-accent/10 text-accent"
                }`}>
                  <service.icon size={28} />
                </div>
                <CardTitle className="text-xl text-card-foreground">{service.title}</CardTitle>
                <CardDescription className="text-muted-foreground leading-relaxed">
                  {service.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 mb-6">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-3 text-sm text-muted-foreground">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button
                  asChild
                  variant="ghost"
                  className="p-0 h-auto text-primary hover:text-primary/80 hover:bg-transparent group-hover:translate-x-1 transition-transform"
                >
                  <Link href="https://lytechnology.com.br/planos">
                    Saiba mais <ArrowRight size={16} className="ml-2" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
