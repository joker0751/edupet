"use client"

import { Button } from "@/components/ui/button"
import { Phone, MapPin, Clock } from "lucide-react"
import { Header } from "@/components/header"

export function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col">
      <Header />

      <div className="flex-1 flex items-center pt-16">
        <div className="container mx-auto px-4 py-12 md:py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-6">
              <div className="inline-block">
                <span className="bg-secondary/20 text-secondary-foreground px-4 py-2 rounded-full text-sm font-medium">
                  🐾 Cuidado profissional para seu pet
                </span>
              </div>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight text-balance">
                Banho e Tosa com carinho em Franca
              </h1>

              <p className="text-xl text-muted-foreground leading-relaxed">
                Banho e Tosa por <span className="text-primary font-bold">R$60,00</span> • Busca e entrega a partir de{" "}
                <span className="text-primary font-bold">R$10</span>
              </p>

              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <a href="https://wa.me/5516992320582" target="_blank" rel="noopener noreferrer">
                  <Button
                    size="lg"
                    className="w-full sm:w-auto bg-primary hover:bg-accent text-primary-foreground text-lg"
                  >
                    <Phone className="w-5 h-5 mr-2" />
                    Agendar pelo WhatsApp
                  </Button>
                </a>
                <Button
                  size="lg"
                  variant="outline"
                  className="w-full sm:w-auto text-lg bg-transparent"
                  onClick={() => document.getElementById("servicos")?.scrollIntoView({ behavior: "smooth" })}
                >
                  Ver Serviços
                </Button>
              </div>

              {/* Quick Info */}
              <div className="grid sm:grid-cols-2 gap-4 pt-6">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-medium text-foreground">Localização</p>
                    <p className="text-sm text-muted-foreground">Santo Agostinho, Franca/SP</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-medium text-foreground">Horário</p>
                    <p className="text-sm text-muted-foreground">Seg–Sáb 8h–18h</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Image */}
            <div className="relative">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <img src="/happy-dog-after-grooming-bath-with-professional-gr.jpg" alt="Pet feliz após banho e tosa" className="w-full h-auto" />
                {/* Price Badge */}
                <div className="absolute top-6 right-6 bg-secondary text-secondary-foreground px-6 py-4 rounded-xl shadow-lg">
                  <p className="text-sm font-medium">Preço Especial</p>
                  <p className="text-3xl font-bold">R$60</p>
                </div>
              </div>

              {/* Decorative Elements */}
              <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-primary/10 rounded-full blur-3xl"></div>
              <div className="absolute -top-6 -right-6 w-32 h-32 bg-secondary/10 rounded-full blur-3xl"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
