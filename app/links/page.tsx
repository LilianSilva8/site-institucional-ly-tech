import type { Metadata } from "next"
import Image from "next/image"
import {
  MessageCircle,
  Globe,
  Mail,
  Instagram,
  Linkedin,
  Briefcase,
  Handshake,
  type LucideIcon,
} from "lucide-react"

export const metadata: Metadata = {
  title: "Ly Tech Solutions | Links",
  description: "Transformando ideias em soluções digitais. Fale com a Ly Tech Solutions.",
  alternates: {
    canonical: "https://links.lytechnology.com.br",
  },
}

type LinkItem = {
  label: string
  description: string
  href: string
  icon: LucideIcon
  external: boolean
  highlight?: boolean
  // Defina como false para ocultar automaticamente links que ainda não existem
  enabled: boolean
}

const links: LinkItem[] = [
  {
    label: "Solicitar Orçamento",
    description: "Fale com a gente pelo WhatsApp",
    href: "https://wa.me/5511925301973",
    icon: MessageCircle,
    external: true,
    highlight: true,
    enabled: true,
  },
  {
    label: "Conheça nosso Site",
    description: "www.lytechnology.com.br",
    href: "https://www.lytechnology.com.br",
    icon: Globe,
    external: true,
    enabled: true,
  },
  {
    label: "Enviar E-mail",
    description: "solutionslytech@gmail.com",
    href: "mailto:solutionslytech@gmail.com",
    icon: Mail,
    external: false,
    enabled: true,
  },
  {
    label: "Instagram",
    description: "@lytechsolutions",
    href: "https://instagram.com/lytechsolutions",
    icon: Instagram,
    external: true,
    enabled: true,
  },
  {
    label: "LinkedIn",
    description: "Nossa presença profissional",
    href: "#",
    icon: Linkedin,
    external: true,
    // Ainda não temos LinkedIn: ficará oculto automaticamente
    enabled: false,
  },
  {
    label: "Portfólio",
    description: "Nossos cases de sucesso",
    href: "/#portfolio",
    icon: Briefcase,
    external: false,
    // Ainda não temos portfólio publicado: ficará oculto automaticamente
    enabled: false,
  },
]

export default function LinksPage() {
  const visibleLinks = links.filter((link) => link.enabled)

  return (
    <main className="relative min-h-dvh overflow-hidden bg-background">
      {/* Fundo decorativo */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -top-32 -left-24 h-72 w-72 rounded-full bg-primary/20 blur-3xl" />
        <div className="absolute top-1/3 -right-24 h-72 w-72 rounded-full bg-secondary/20 blur-3xl" />
        <div className="absolute bottom-0 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-accent/15 blur-3xl" />
      </div>

      <div className="relative mx-auto flex min-h-dvh w-full max-w-md flex-col items-center px-5 py-12 sm:py-16">
        {/* Cabeçalho */}
        <header className="flex flex-col items-center text-center">
          <div className="ly-animate-float rounded-2xl border border-border bg-card/60 p-5 shadow-lg shadow-primary/5 backdrop-blur">
            <Image
              src="/images/logo-central.png"
              alt="Logotipo da Ly Tech Solutions"
              width={200}
              height={150}
              priority
              className="h-28 w-auto sm:h-32"
            />
          </div>
          <p className="ly-animate-up mt-6 max-w-xs text-pretty text-sm leading-relaxed text-muted-foreground sm:text-base" style={{ animationDelay: "160ms" }}>
            Transformando ideias em soluções digitais
          </p>
          <div className="ly-animate-up mt-4 h-1 w-16 rounded-full bg-destructive" style={{ animationDelay: "220ms" }} />
        </header>

        {/* Links */}
        <nav aria-label="Links da Ly Tech Solutions" className="mt-10 w-full">
          <ul className="flex flex-col gap-3.5">
            {visibleLinks.map((link, index) => {
              const Icon = link.icon
              return (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target={link.external ? "_blank" : undefined}
                    rel={link.external ? "noopener noreferrer" : undefined}
                    className={[
                      "ly-animate-up group flex items-center gap-4 rounded-2xl border px-5 py-4 transition-all duration-300",
                      "hover:-translate-y-0.5 focus-visible:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                      link.highlight
                        ? "border-transparent bg-primary text-primary-foreground shadow-lg shadow-primary/25 hover:bg-primary/90"
                        : "border-border bg-card/70 text-card-foreground backdrop-blur hover:border-primary/50 hover:bg-card",
                    ].join(" ")}
                    style={{ animationDelay: `${300 + index * 80}ms` }}
                  >
                    <span
                      className={[
                        "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-110",
                        link.highlight ? "bg-primary-foreground/15" : "bg-primary/10",
                      ].join(" ")}
                    >
                      <Icon
                        size={22}
                        className={link.highlight ? "text-primary-foreground" : "text-primary"}
                        aria-hidden="true"
                      />
                    </span>
                    <span className="flex flex-col">
                      <span className="font-medium leading-tight">{link.label}</span>
                      <span
                        className={[
                          "text-xs leading-tight",
                          link.highlight ? "text-primary-foreground/80" : "text-muted-foreground",
                        ].join(" ")}
                      >
                        {link.description}
                      </span>
                    </span>
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>

        {/* Seção de parceria */}
        <section
          className="ly-animate-up mt-8 w-full rounded-2xl border border-destructive/30 bg-card/70 p-6 text-center backdrop-blur"
          style={{ animationDelay: `${300 + visibleLinks.length * 80 + 100}ms` }}
        >
          <span className="inline-flex items-center justify-center rounded-full bg-destructive/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-destructive">
            Programa de Parceria
          </span>
          <h2 className="mt-4 font-heading text-lg font-bold text-foreground text-balance">
            Estamos selecionando empresas parceiras
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            Desenvolva conosco os primeiros cases de sucesso da Ly Tech com condições especiais.
          </p>
          <a
            href="https://wa.me/5511925301973?text=Ol%C3%A1!%20Quero%20ser%20um%20parceiro%20da%20Ly%20Tech."
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-secondary px-5 py-3.5 font-medium text-secondary-foreground shadow-lg shadow-secondary/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-secondary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            <Handshake size={18} aria-hidden="true" />
            Quero ser um parceiro
          </a>
        </section>

        {/* Rodapé */}
        <footer className="mt-auto pt-10 text-center">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} Ly Tech Solutions
          </p>
        </footer>
      </div>
    </main>
  )
}
