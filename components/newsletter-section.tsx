"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Mail } from "lucide-react"

export function NewsletterSection() {
  const [email, setEmail] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle newsletter subscription
    console.log("Newsletter subscription:", email)
    setEmail("")
  }

  return (
    <section className="py-16 md:py-24 bg-primary text-primary-foreground">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto text-center space-y-6">
          <Mail className="h-12 w-12 mx-auto" />
          <h2 className="font-serif text-3xl md:text-4xl font-semibold">Receba ofertas exclusivas</h2>
          <p className="text-lg text-primary-foreground/90 leading-relaxed">
            Cadastre-se na nossa newsletter e fique por dentro das novidades e promoções especiais
          </p>

          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto pt-4">
            <Input
              type="email"
              placeholder="Seu melhor e-mail"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="flex-1 bg-primary-foreground text-foreground border-none"
            />
            <Button type="submit" variant="secondary" size="lg">
              Cadastrar
            </Button>
          </form>
        </div>
      </div>
    </section>
  )
}
