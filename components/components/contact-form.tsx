"use client"

import { useActionState } from "react"
import { Send } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"

import { sendContact, type ContactFormState } from "@/app/actions/send-contact"

const initialState: ContactFormState = {
  status: "idle",
}

export function ContactForm() {
  const [state, formAction] = useActionState(sendContact, initialState)

  return (
    <form action={formAction} className="space-y-6">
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
        className="w-full bg-primary hover:bg-primary/90 text-primary-foreground py-6"
      >
        <Send size={18} className="mr-2" />
        Enviar mensagem
      </Button>

    </form>
  )
}
