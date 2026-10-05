"use client"

import { useState, type FormEvent } from "react"
import { Send } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { WHATSAPP_NUMBER } from "@/lib/whatsapp"

const improvementOptions = [
  "Criar um site",
  "Melhorar meu site atual",
  "Melhorar minha presença digital",
  "Conseguir mais contatos/clientes",
  "Automatizar processos",
  "Ainda não sei e gostaria de orientação",
]

export function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle")

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setIsSubmitting(true)
    setStatus("idle")

    const form = event.currentTarget
    const formData = new FormData(form)
    const improvements = formData.getAll("melhorias") as string[]
    const authorization = formData.get("autorizacao") === "on"

    if (!authorization || improvements.length === 0) {
      setStatus("error")
      setIsSubmitting(false)
      return
    }

    const message = [
      "Olá! Gostaria de solicitar meu Diagnóstico Digital Gratuito.",
      "",
      `Nome: ${formData.get("nome")}`,
      `Nome da empresa: ${formData.get("empresa")}`,
      `Segmento: ${formData.get("segmento")}`,
      `Instagram da empresa: ${formData.get("instagram") || "Não informado"}`,
      `O que gostaria de melhorar: ${improvements.join(", ")}`,
      `WhatsApp: ${formData.get("whatsapp")}`,
      "",
      "Autorização: Autorizo a Ly Tech a entrar em contato comigo pelo WhatsApp para apresentar o diagnóstico solicitado.",
    ].join("\n")

    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer")
    form.reset()
    setStatus("success")
    setIsSubmitting(false)
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6">
      <div className="grid gap-6 md:grid-cols-2">
        <div className="flex flex-col gap-2">
          <Label htmlFor="nome">Nome</Label>
          <Input id="nome" name="nome" placeholder="Seu nome completo" required />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="empresa">Nome da empresa</Label>
          <Input id="empresa" name="empresa" placeholder="Nome da empresa" required />
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="flex flex-col gap-2">
          <Label htmlFor="segmento">Segmento</Label>
          <Input id="segmento" name="segmento" placeholder="Ex.: saúde, varejo, serviços" required />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="instagram">Instagram da empresa</Label>
          <Input id="instagram" name="instagram" placeholder="@suaempresa" />
        </div>
      </div>

      <fieldset className="flex flex-col gap-3">
        <legend className="mb-1 text-sm font-medium">O que você gostaria de melhorar?</legend>
        {improvementOptions.map((option) => (
          <label key={option} className="flex items-center gap-3 text-sm text-muted-foreground">
            <Checkbox name="melhorias" value={option} />
            <span>{option}</span>
          </label>
        ))}
      </fieldset>

      <div className="flex flex-col gap-2">
        <Label htmlFor="whatsapp">WhatsApp</Label>
        <Input id="whatsapp" name="whatsapp" type="tel" placeholder="(11) 99999-9999" required />
      </div>

      <label className="flex items-start gap-3 text-sm text-muted-foreground">
        <Checkbox name="autorizacao" required className="mt-0.5" />
        <span>Autorizo a Ly Tech a entrar em contato comigo pelo WhatsApp para apresentar o diagnóstico solicitado.</span>
      </label>

      {status === "success" && (
        <p role="status" className="text-sm text-primary">
          Mensagem enviada com sucesso. Um de nossos desenvolvedores entrará em contato com você.
        </p>
      )}
      {status === "error" && (
        <p role="alert" className="text-sm text-destructive">
          Selecione ao menos uma melhoria e autorize o contato pelo WhatsApp.
        </p>
      )}

      <Button type="submit" disabled={isSubmitting} className="w-full bg-primary py-6 text-primary-foreground hover:bg-primary/90">
        <Send data-icon="inline-start" />
        {isSubmitting ? "Abrindo WhatsApp..." : "Solicitar diagnóstico pelo WhatsApp"}
      </Button>
    </form>
  )
}
