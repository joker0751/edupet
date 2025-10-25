import { CheckCircle } from "lucide-react"

const differentials = [
  "Atendimento humano e personalizado",
  "Transporte seguro e confortável",
  "Produtos hipoalergênicos de qualidade",
  "Espaço limpo e seguro",
  "Planos mensais com economia",
  "Profissional experiente",
]

export function AboutSection() {
  return (
    <section id="sobre" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-xl">
              <img
                src="/professional-pet-groomer-caring-for-dog-in-clean-m.jpg"
                alt="Eduardo Pet Shop - Profissional cuidando de pet"
                className="w-full h-auto"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 w-40 h-40 bg-secondary/10 rounded-full blur-3xl"></div>
          </div>

          {/* Content */}
          <div className="space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">Quem Somos</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              O Eduardo Pet Shop oferece serviços de banho, tosa e cuidados para pets com atenção, higiene e segurança.
              Atuamos em Franca/SP e região com profissional experiente, produtos de qualidade e atendimento
              personalizado.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Nossa missão é cuidar do seu melhor amigo como se fosse da família.
            </p>

            <div className="space-y-3 pt-4">
              <h3 className="text-xl font-semibold text-foreground mb-4">Nossos Diferenciais</h3>
              {differentials.map((item, index) => (
                <div key={index} className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-foreground">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
