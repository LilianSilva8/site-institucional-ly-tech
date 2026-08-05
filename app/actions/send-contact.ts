"use server"

import { Resend } from "resend"

const CONTACT_EMAIL = "solutionslytech@gmail.com"

export type ContactFormState = {
  status: "idle" | "success" | "error"
  message?: string
}

export async function sendContact(
  _prevState: ContactFormState,
  formData: FormData,
): Promise<ContactFormState> {
  const nome = String(formData.get("nome") ?? "").trim()
  const empresa = String(formData.get("empresa") ?? "").trim()
  const telefone = String(formData.get("telefone") ?? "").trim()
  const email = String(formData.get("email") ?? "").trim()
  const servico = String(formData.get("servico") ?? "").trim()
  const mensagem = String(formData.get("mensagem") ?? "").trim()

  // Validação básica no servidor
  if (!nome || !email || !telefone || !mensagem) {
    return {
      status: "error",
      message: "Preencha os campos obrigatórios.",
    }
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailRegex.test(email)) {
    return {
      status: "error",
      message: "Informe um e-mail válido.",
    }
  }

  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey) {
    return {
      status: "error",
      message: "Serviço de e-mail indisponível no momento.",
    }
  }

  const resend = new Resend(apiKey)

  const bodyLines = [
    `Nome: ${nome}`,
    `Empresa: ${empresa || "-"}`,
    `Telefone: ${telefone}`,
    `E-mail: ${email}`,
    `Serviço escolhido: ${servico || "-"}`,
    "",
    "Mensagem:",
    mensagem,
  ]

  try {
    const { error } = await resend.emails.send({
      from: "Ly Tech <onboarding@resend.dev>",
      to: [CONTACT_EMAIL],
      replyTo: email,
      subject: "Solicitação de Orçamento - Ly Tech",
      text: bodyLines.join("\n"),
      html: `
        <div style="font-family: Arial, sans-serif; color: #0A1F44; line-height: 1.6;">
          <h2 style="color: #1da1f2; margin-bottom: 16px;">Solicitação de Orçamento - Ly Tech</h2>
          <p><strong>Nome:</strong> ${nome}</p>
          <p><strong>Empresa:</strong> ${empresa || "-"}</p>
          <p><strong>Telefone:</strong> ${telefone}</p>
          <p><strong>E-mail:</strong> ${email}</p>
          <p><strong>Serviço escolhido:</strong> ${servico || "-"}</p>
          <p style="margin-top: 16px;"><strong>Mensagem:</strong></p>
          <p style="white-space: pre-wrap;">${mensagem}</p>
        </div>
      `,
    })

    if (error) {
      console.log("[v0] Resend error:", error)
      return {
        status: "error",
        message: "Não foi possível enviar. Tente novamente.",
      }
    }

    return { status: "success" }
  } catch (err) {
    console.log("[v0] Erro ao enviar contato:", err)
    return {
      status: "error",
      message: "Não foi possível enviar. Tente novamente.",
    }
  }
}
