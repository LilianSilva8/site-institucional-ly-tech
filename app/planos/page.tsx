import type { Metadata } from "next"
import { PricingPlans } from "@/components/pricing-plans"

export const metadata: Metadata = {
  title: "Planos | Ly Tech",
  description: "Conheça os planos Start, Business e Enterprise da Ly Tech.",
}

export default function PlanosPage() {
  return <PricingPlans />
}
