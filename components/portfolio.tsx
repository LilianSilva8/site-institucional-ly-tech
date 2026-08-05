"use client"

import { Check, Rocket, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

const highlights = [
  "Sites institucionais",
  "Landing Pages",
  "Automações",
  "Sistemas personalizados",
]

export function Portfolio() {
  const scrollToContact = () => {
    document.getElementById("contato")?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section id="portfolio" className="py-24 lg:py-32">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-primary font-medium text-sm uppercase tracking-wider">Portfólio</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-4 mb-6 text-balance">
            Estamos construindo nossos primeiros cases de sucesso
          </h2>
          <p className="text-muted-foreground text-lg max-w-3xl mx-auto leading-relaxed text-pretty">
            A Ly Tech está selecionando empresas parceiras para desenvolver projetos com condições especiais.
            Em troca, poderemos apresentar o resultado como parte do nosso portfólio.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="relative overflow-hidden rounded-2xl border border-border bg-card p-8 lg:p-12">
            <div className="absolute -top-24 -right-24 w-64 h-64 rounded-full bg-primary/10 blur-3xl" aria-hidden="true" />
            <div className="absolute -bottom-24 -left-24 w-64 h-64 rounded-full bg-secondary/10 blur-3xl" aria-hidden="true" />

            <div className="relative">
              <div className="flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-secondary mx-auto mb-8">
                <Rocket className="text-primary-foreground" size={28} />
              </div>

              <div className="grid sm:grid-cols-2 gap-4 max-w-xl mx-auto mb-10">
                {highlights.map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <span className="flex items-center justify-center w-6 h-6 rounded-full bg-primary/15 flex-shrink-0">
                      <Check className="text-primary" size={16} />
                    </span>
                    <span className="text-card-foreground font-medium">{item}</span>
                  </div>
                ))}
              </div>

              <div className="text-center">
                <p className="text-lg text-card-foreground font-semibold mb-6 text-balance">
                  Quer ser um dos primeiros parceiros?
                </p>
                <Button
                  size="lg"
                  onClick={scrollToContact}
                  className="bg-primary hover:bg-primary/90 text-primary-foreground gap-2"
                >
                  Entre em contato
                  <ArrowRight size={18} />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
