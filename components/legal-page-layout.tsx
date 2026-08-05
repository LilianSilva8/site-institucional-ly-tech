import type { ReactNode } from "react"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { Footer } from "@/components/footer"

interface LegalPageLayoutProps {
  title: string
  lastUpdated: string
  children: ReactNode
}

export function LegalPageLayout({ title, lastUpdated, children }: LegalPageLayoutProps) {
  return (
    <main className="min-h-screen bg-background flex flex-col">
      {/* Top bar */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            <Link href="/" className="flex items-center gap-2">
              <span className="text-xl lg:text-2xl font-bold text-foreground">
                Ly <span className="text-primary">Tech</span>
              </span>
            </Link>
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
            >
              <ArrowLeft size={16} />
              Voltar ao site
            </Link>
          </div>
        </div>
      </header>

      {/* Content */}
      <section className="flex-1 pt-28 lg:pt-36 pb-16 lg:pb-24">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <h1 className="text-3xl lg:text-4xl font-bold text-foreground text-balance font-heading">
              {title}
            </h1>
            <p className="mt-3 text-sm text-muted-foreground">
              Última atualização: {lastUpdated}
            </p>
            <div className="mt-10 space-y-10">{children}</div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}

interface LegalSectionProps {
  heading: string
  children: ReactNode
}

export function LegalSection({ heading, children }: LegalSectionProps) {
  return (
    <div className="space-y-4">
      <h2 className="text-xl lg:text-2xl font-semibold text-foreground font-heading">{heading}</h2>
      <div className="space-y-4 text-muted-foreground leading-relaxed text-pretty">{children}</div>
    </div>
  )
}
