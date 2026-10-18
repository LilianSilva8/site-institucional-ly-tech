"use client"
import { ContactForm } from "@/components/ui/contact-form"
import { Instagram, Mail, MessageSquare, Phone, Send } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"

const contactInfo = [
  {
    icon: Mail,
    title: "Email",
    value: "solutionslytech@gmail.com",
    href: "mailto:solutionslytech@gmail.com",
  },
  {
    icon: Phone,
    title: "Telefone",
    value: "(11) 92530-1973",
    href: "https://wa.me/5511925301973",
  },
  {
    icon: MessageSquare,
    title: "WhatsApp",
    value: "Fale conosco",
    href: "https://wa.me/5511925301973",
  },
  {
    icon: Instagram,
    title: "Instagram",
    value: "@lytechsolutions",
    href: "https://instagram.com/lytechsolutions",
  },
]

export function Contact() {
  return (
    <section id="contato" className="py-24 lg:py-32">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-primary font-medium text-sm uppercase tracking-wider">Contato</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-4 mb-6 text-balance">
            Solicite seu Diagnóstico Digital Gratuito
          </h2>
          <div className="text-muted-foreground text-lg max-w-2xl mx-auto flex flex-col gap-4">
            <p>Quer descobrir como sua empresa pode melhorar sua presença digital?</p>
            <p>
              A Ly Tech realiza uma análise inicial gratuita da presença digital do seu negócio e identifica oportunidades de melhoria em site, redes sociais, apresentação da empresa e geração de contatos. Basta preencher o formulário abaixo:
            </p>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Contact Info Cards */}
          <div className="space-y-4">
            {contactInfo.map((info) => (
              <a 
                key={info.title}
                href={info.href}
                target={info.href.startsWith("http") ? "_blank" : undefined}
                rel={info.href.startsWith("http") ? "noopener noreferrer" : undefined}
              >
                <Card className="bg-card border-border hover:border-primary/50 transition-colors cursor-pointer">
                  <CardContent className="flex items-center gap-4 p-5">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                      <info.icon className="text-primary" size={22} />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">{info.title}</p>
                      <p className="text-foreground font-medium">{info.value}</p>
                    </div>
                  </CardContent>
                </Card>
              </a>
            ))}
          </div>

          {/* Contact Form */}
          <Card className="lg:col-span-2 bg-card border-border">
            <CardContent className="p-6 lg:p-8">
              <ContactForm />
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
