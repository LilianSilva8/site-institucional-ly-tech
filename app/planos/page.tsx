import type { Metadata } from "next"
import { PricingPlans } from "@/components/pricing-plans"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

export const metadata: Metadata = {
  title: "Planos | Ly Tech",
  description: "Conheça os planos Start, Business e Enterprise da Ly Tech.",
}

export default function PlanosPage() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <PricingPlans />
      <Footer />
    </main>
  )
}
