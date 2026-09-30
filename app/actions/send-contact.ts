"use server"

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

  const accessKey = process.env.WEB3FORMS_ACCESS_KEY
  if (!accessKey) {
    return {
      status: "error",
      message: "Serviço de e-mail indisponível no momento.",
    }
  }

  try {
    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        access_key: accessKey,
        subject: "Solicitação de Orçamento - Ly Tech",
        from_name: "Site Ly Tech",
        replyto: email,
        nome,
        empresa: empresa || "-",
        telefone,
        email,
        servico: servico || "-",
        mensagem,
      }),
    })

    const result = (await response.json()) as { success?: boolean }

    if (!response.ok || !result.success) {
      return {
        status: "error",
        message: "Não foi possível enviar. Tente novamente.",
      }
    }

    return { status: "success" }
  } catch {
    return {
      status: "error",
      message: "Não foi possível enviar. Tente novamente.",
    }
  }
}
