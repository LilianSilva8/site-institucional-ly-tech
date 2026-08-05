"use client"

import { CheckCircle2, Code2, Rocket, Users } from "lucide-react"

const features = [
  {
    icon: Code2,
    title: "Código de Qualidade",
    description: "Desenvolvemos com as melhores práticas e tecnologias modernas do mercado.",
  },
  {
    icon: Rocket,
    title: "Performance",
    description: "Sites rápidos e otimizados para garantir a melhor experiência aos usuários.",
  },
  {
    icon: Users,
    title: "Suporte Dedicado",
    description: "Acompanhamento contínuo e suporte técnico para seu projeto.",
  },
]

const values = [
  "Compromisso com prazos",
  "Comunicação transparente",
  "Design centrado no usuário",
  "Tecnologias atualizadas",
]

export function About() {
  return (
    <section id="sobre" className="py-24 lg:py-32 bg-muted/30">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div>
            <span className="text-primary font-medium text-sm uppercase tracking-wider">Sobre Nós</span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-4 mb-6 text-balance">
              Mais que uma agência, somos seu parceiro digital
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-8">
              A Ly Tech nasceu da paixão por tecnologia e do desejo de ajudar empresas a crescerem no mundo digital. 
              Nossa equipe é formada por profissionais especializados em desenvolvimento web, design e marketing digital.
            </p>
            
            <div className="grid grid-cols-2 gap-4">
              {values.map((value) => (
                <div key={value} className="flex items-center gap-3">
                  <CheckCircle2 className="text-primary flex-shrink-0" size={20} />
                  <span className="text-foreground text-sm">{value}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            {features.map((feature) => (
              <div 
                key={feature.title} 
                className="flex gap-5 p-6 rounded-xl bg-card border border-border hover:border-primary/50 transition-colors"
              >
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <feature.icon className="text-primary" size={24} />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-card-foreground mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
