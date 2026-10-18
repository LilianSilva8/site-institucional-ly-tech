"use client"

import { useState } from "react"
import Link from "next/link"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"

const navLinks = [
  { href: "https://lytechnology.com.br/#inicio", label: "Início" },
  { href: "https://lytechnology.com.br/#servicos", label: "Serviços" },
  { href: "https://lytechnology.com.br/#portfolio", label: "Portfólio" },
  { href: "https://lytechnology.com.br/planos", label: "Planos" },
  { href: "https://lytechnology.com.br/#sobre", label: "Sobre" },
  { href: "https://lytechnology.com.br/#contato", label: "Contato" },
]

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="container relative mx-auto px-4 lg:px-8">
        <div className="flex h-16 items-center justify-between lg:h-20">
          <Link href="/" className="flex items-center gap-2" aria-label="Ly Tech - início">
            <span className="text-xl font-bold text-foreground lg:text-2xl">
              Ly <span className="text-primary">Tech</span>
            </span>
          </Link>

          <Button
            variant="outline"
            size="sm"
            className="absolute left-1/2 -translate-x-1/2 gap-2 border-primary/30 bg-background/80 px-5 text-foreground shadow-sm backdrop-blur-sm hover:border-primary hover:bg-primary/10"
            onClick={() => setIsMenuOpen(true)}
            aria-expanded={isMenuOpen}
            aria-controls="main-menu"
          >
            <Menu data-icon="inline-start" />
            <span>Menu</span>
          </Button>

          <Button
            className="hidden bg-primary text-primary-foreground hover:bg-primary/90 sm:inline-flex"
            onClick={() => document.getElementById("contato")?.scrollIntoView({ behavior: "smooth" })}
          >
            Solicitar Orçamento
          </Button>
        </div>

        {isMenuOpen && (
          <div className="fixed inset-0 z-50 flex items-start justify-center bg-background/70 px-4 py-5 backdrop-blur-sm sm:py-10" role="presentation" onClick={() => setIsMenuOpen(false)}>
            <nav
              id="main-menu"
              className="relative max-h-[calc(100svh-2.5rem)] w-full max-w-3xl overflow-y-auto rounded-3xl border border-primary/20 bg-card p-6 shadow-2xl sm:max-h-[calc(100svh-5rem)] sm:p-10"
              aria-label="Navegação principal"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="mb-8 flex items-center justify-between">
                <span className="text-2xl font-bold text-foreground">Ly <span className="text-primary">Tech</span></span>
                <Button variant="ghost" size="icon" onClick={() => setIsMenuOpen(false)} aria-label="Fechar menu">
                  <X />
                </Button>
              </div>
              <div className="grid gap-2 sm:grid-cols-2">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="rounded-2xl px-5 py-4 text-lg font-medium text-muted-foreground transition-colors hover:bg-primary/10 hover:text-primary"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
              <Button className="mt-6 w-full bg-primary text-primary-foreground hover:bg-primary/90" onClick={() => { setIsMenuOpen(false); document.getElementById("contato")?.scrollIntoView({ behavior: "smooth" }) }}>
                Solicitar Orçamento
              </Button>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
