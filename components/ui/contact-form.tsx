"use client"

import { useState, type FormEvent } from "react"
import { Send } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"

type ContactFormState = {
  status: "idle" | "success" | "error"
  message?: string
}

export function ContactForm() {
  const [state, setState] = useState<ContactFormState>({ status: "idle" })
  const [isSubmitting, setIsSubmitting] = useState(false)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setIsSubmitting(true)
    setState({ status: "idle" })

    const form = event.currentTarget
    const formData = new FormData(form)
    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY

    if (!accessKey) {
      setState({ status: "error", message: "Serviço de e-mail indisponível no momento." })
      setIsSubmitting(false)
      return
    }

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: accessKey,
          subject: "Solicitação de Orçamento - Ly Tech",
          from_name: "Site Ly Tech",
          replyto: formData.get("email"),
          nome: formData.get("nome"),
          empresa: formData.get("empresa") || "-",
          telefone: formData.get("telefone"),
          email: formData.get("email"),
          servico: formData.get("servico") || "-",
          mensagem: formData.get("mensagem"),
        }),
      })
      const result = (await response.json()) as { success?: boolean; message?: string }

      if (!response.ok || !result.success) {
        throw new Error(result.message)
      }

      setState({ status: "success" })
      form.reset()
    } catch {
      setState({ status: "error", message: "Não foi possível enviar. Tente novamente." })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid md:grid-cols-2 gap-6">

        <div className="space-y-2">
          <Label htmlFor="nome">Nome</Label>
          <Input
            id="nome"
            name="nome"
            placeholder="Seu nome completo"
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            name="email"
            type="email"
            placeholder="seu@email.com"
            required
          />
        </div>

      </div>

      <div className="space-y-2">
        <Label htmlFor="telefone">Telefone</Label>
        <Input
          id="telefone"
          name="telefone"
          placeholder="(11) 99999-9999"
          required
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="empresa">Empresa</Label>
        <Input
          id="empresa"
          name="empresa"
          placeholder="Nome da empresa (opcional)"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="servico">Serviço desejado</Label>
        <Input
          id="servico"
          name="servico"
          placeholder="Site, e-commerce, landing page..."
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="mensagem">Mensagem</Label>
        <Textarea
          id="mensagem"
          name="mensagem"
          placeholder="Descreva seu projeto ou dúvida..."
          rows={5}
          required
        />
      </div>

      {state.status === "success" && (
        <p className="text-sm text-green-600">
          Mensagem enviada com sucesso! Entraremos em contato em breve.
        </p>
      )}

      {state.status === "error" && (
        <p className="text-sm text-red-600">
          {state.message}
        </p>
      )}

      <Button
        type="submit"
        disabled={isSubmitting}
        className="w-full bg-primary hover:bg-primary/90 text-primary-foreground py-6"
      >
        <Send size={18} className="mr-2" />
        {isSubmitting ? "Enviando..." : "Enviar mensagem"}
      </Button>

    </form>
  )
}
