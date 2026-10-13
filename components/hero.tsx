"use client"

import { ArrowRight, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Hero() {
  return (
    <section
      id="inicio"
      className="relative flex min-h-[calc(100svh-5rem)] items-center overflow-hidden pt-20"
      style={{
        backgroundImage: "url('https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Foto%20lytech-6IJRZS7KpuPz8NqtGOiYeI9J5mDRiI.jpeg')",
        backgroundPosition: "center",
        backgroundSize: "cover",
      }}
    >
      <div
        data-hero-image
        className="absolute inset-0 scale-105 bg-cover bg-center"
        style={{ backgroundImage: "inherit" }}
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#031329]/95 via-[#031329]/75 to-[#031329]/20" />
      <div className="absolute inset-0 bg-[#031329]/20" />

      <div className="container relative z-10 mx-auto px-4 py-20 sm:px-6 lg:px-8">
        <div className="max-w-3xl text-left">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-[#031329]/55 px-4 py-2 text-sm font-medium text-primary backdrop-blur-sm sm:mb-8">
            <Sparkles size={16} aria-hidden="true" />
            <span>Transformando ideias em realidade digital</span>
          </div>

          <h1 className="mb-6 max-w-3xl text-4xl font-bold leading-tight text-white text-balance sm:text-5xl lg:text-7xl">
            Desenvolvemos{" "}
            <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
              soluções web
            </span>{" "}
            que impulsionam seu negócio
          </h1>

          <p className="mb-10 max-w-2xl text-base leading-relaxed text-white/80 text-pretty sm:text-lg md:text-xl">
            E-commerce, sites institucionais e ferramentas de link na bio. Criamos experiências digitais que convertem visitantes em clientes.
          </p>

          <div className="flex flex-col gap-4 sm:flex-row">
            <Button
              size="lg"
              className="w-full bg-primary px-8 py-6 text-lg text-primary-foreground hover:bg-primary/90 sm:w-auto"
              onClick={() => document.getElementById("contato")?.scrollIntoView({ behavior: "smooth" })}
            >
              Começar meu projeto
              <ArrowRight className="ml-2" size={20} />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="w-full border-white/40 bg-white/10 px-8 py-6 text-lg text-white backdrop-blur-sm hover:bg-white/20 hover:text-white sm:w-auto"
              onClick={() => document.getElementById("portfolio")?.scrollIntoView({ behavior: "smooth" })}
            >
              Participar do Portfólio
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
