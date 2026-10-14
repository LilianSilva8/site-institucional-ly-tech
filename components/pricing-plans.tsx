"use client"

import { useMemo, useState } from "react"
import Link from "next/link"
import { Check, CircleHelp } from "lucide-react"
import { Button } from "@/components/ui/button"
import { WHATSAPP_NUMBER } from "@/lib/whatsapp"

const plans = [
  {
    name: "Start",
    description: "Ideal para quem está iniciando",
    initial: 647,
    monthlyHosting: 26,
    annualHosting: 251,
    monthlySupport: 71,
    hourlySupport: 80,
    features: ["Site institucional", "Até cinco páginas", "Domínio incluso", "Link na bio", "SSL + SEO básico", "Formulário no site"],
  },
  {
    name: "Business",
    description: "Para empresas comerciais",
    initial: 1232,
    monthlyHosting: 35,
    annualHosting: 296,
    monthlySupport: 71,
    hourlySupport: 80,
    features: ["Site e-commerce básico", "Domínio incluso", "Até dez páginas", "SSL + SEO avançado", "Consultoria", "API"],
  },
  {
    name: "Enterprise",
    description: "Para empresas que precisam de soluções completas",
    initial: 1971,
    monthlyHosting: 44,
    annualHosting: 395,
    monthlySupport: 125,
    hourlySupport: 98,
    features: ["Tudo do Business", "E-commerce", "Sistema de gestão sob medida", "Logins e usuários", "Integrações e APIs", "Automações", "Assistente virtual", "Treinamentos"],
  },
]

const money = (value: number) => value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })

type Billing = "monthly" | "annual"
type Support = "monthly" | "hourly" | null

export function PricingPlans() {
  const [billing, setBilling] = useState<Billing>("monthly")
  const [support, setSupport] = useState<Record<string, Support>>({})

  const selectedCount = useMemo(() => Object.values(support).filter(Boolean).length, [support])

  function chooseSupport(planName: string, value: Exclude<Support, null>) {
    setSupport((current) => ({ ...current, [planName]: current[planName] === value ? null : value }))
  }

  return (
    <main className="min-h-screen bg-background px-4 pb-20 pt-32 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <Link href="/" className="mb-8 inline-block text-sm font-semibold text-primary hover:text-primary/80">← Voltar para o início</Link>
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-primary">Planos Ly Tech</p>
          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">Escolha a estrutura ideal para o seu próximo projeto</h1>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">Compare os planos e selecione a periodicidade de hospedagem. O suporte é opcional, mas é necessário escolher uma modalidade para concluir a contratação.</p>

          <div className="mx-auto mt-8 inline-flex rounded-full border border-border bg-card p-1 shadow-sm" aria-label="Periodicidade da hospedagem">
            {(["monthly", "annual"] as const).map((option) => (
              <button key={option} type="button" onClick={() => setBilling(option)} aria-pressed={billing === option} className={`rounded-full px-6 py-3 text-sm font-semibold transition-colors ${billing === option ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"}`}>
                {option === "monthly" ? "Mensal" : "Anual"}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {plans.map((plan, index) => {
            const selectedSupport = support[plan.name] ?? null
            const hosting = billing === "monthly" ? plan.monthlyHosting : plan.annualHosting
            return (
              <article key={plan.name} className={`relative flex flex-col rounded-3xl border bg-card p-6 shadow-sm transition-all sm:p-8 ${index === 1 ? "border-primary shadow-lg shadow-primary/10" : "border-border"}`}>
                {index === 1 && <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-primary px-4 py-1 text-xs font-bold uppercase tracking-wider text-primary-foreground">Mais escolhido</span>}
                <div>
                  <h2 className="text-2xl font-bold text-card-foreground">{plan.name}</h2>
                  <p className="mt-2 min-h-12 text-muted-foreground">{plan.description}</p>
                  <div className="mt-6 border-b border-border pb-6">
                    <p className="text-sm text-muted-foreground">Investimento inicial</p>
                    <p className="mt-1 text-3xl font-bold text-foreground">{money(plan.initial)}</p>
                    <p className="mt-4 text-sm text-muted-foreground">Hospedagem {billing === "monthly" ? "mensal" : "anual"}</p>
                    <p className="text-xl font-semibold text-primary">{money(hosting)} <span className="text-sm font-normal text-muted-foreground">/ {billing === "monthly" ? "mês" : "ano"}</span></p>
                  </div>
                  <ul className="flex flex-col gap-3 py-6">
                    {plan.features.map((feature) => <li key={feature} className="flex gap-3 text-sm text-muted-foreground"><Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />{feature}</li>)}
                  </ul>
                </div>

                <div className="mt-auto border-t border-border pt-6">
                  <div className="mb-4 flex items-center gap-2 text-sm font-semibold text-foreground"><CircleHelp className="size-4 text-primary" />Escolha seu suporte</div>
                  <div className="grid gap-2">
                    <button type="button" onClick={() => chooseSupport(plan.name, "monthly")} aria-pressed={selectedSupport === "monthly"} className={`flex items-center justify-between rounded-2xl border px-4 py-3 text-left text-sm transition-colors ${selectedSupport === "monthly" ? "border-primary bg-primary/10 text-foreground" : "border-border text-muted-foreground hover:border-primary/50"}`}>
                      <span>Suporte Mensal</span><strong>{money(plan.monthlySupport)} / mês</strong>
                    </button>
                    <button type="button" onClick={() => chooseSupport(plan.name, "hourly")} aria-pressed={selectedSupport === "hourly"} className={`flex items-center justify-between rounded-2xl border px-4 py-3 text-left text-sm transition-colors ${selectedSupport === "hourly" ? "border-primary bg-primary/10 text-foreground" : "border-border text-muted-foreground hover:border-primary/50"}`}>
                      <span>Suporte Avulso</span><strong>{money(plan.hourlySupport)} / hora</strong>
                    </button>
                  </div>
                  <Button className="mt-5 w-full" disabled={!selectedSupport} asChild={Boolean(selectedSupport)}>
                    {selectedSupport ? <a href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`Tenho interesse em contratar o plano ${plan.name}`)}`} target="_blank" rel="noreferrer">Tenho interesse</a> : <span>Selecione um suporte</span>}
                  </Button>
                </div>
              </article>
            )
          })}
        </div>
        <p className="mt-8 text-center text-sm text-muted-foreground">{selectedCount === 0 ? "Selecione o suporte mensal ou avulso em um plano para continuar." : "Suporte selecionado. Fale com a Ly Tech para finalizar sua contratação."}</p>
      </div>
    </main>
  )
}
