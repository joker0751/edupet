import { Sparkles, Scissors, Droplets, Truck, Heart } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

const services = [
  {
    icon: Droplets,
    title: "Banho Completo",
    description: "Higienização, secagem, escovação e perfume para deixar seu pet cheiroso e limpo.",
  },
  {
    icon: Scissors,
    title: "Tosa Profissional",
    description: "Tosa higiênica e estilosa conforme o porte e padrão solicitado.",
  },
  {
    icon: Sparkles,
    title: "Tratamento de Pelagem",
    description: "Escovação e tratamento para controle de nós e pelo solto.",
  },
  {
    icon: Truck,
    title: "Busca e Entrega",
    description: "Transporte porta a porta com segurança. Taxa a partir de R$10.",
  },
  {
    icon: Heart,
    title: "Cuidados Especiais",
    description: "Atendimento para filhotes e pets idosos com cuidado extra.",
  },
]

export function ServicesOverview() {
  return (
    <section id="servicos" className="py-20 bg-muted">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Nossos Serviços</h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Oferecemos cuidados completos para o seu pet com profissionalismo, carinho e produtos de qualidade.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <Card key={index} className="border-border hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">{service.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{service.description}</p>
                </CardContent>
              </Card>
            )
          })}
        </div>

        <div className="text-center">
          <a href="https://wa.me/5516992320582" target="_blank" rel="noopener noreferrer">
            <Button size="lg" className="bg-primary hover:bg-accent text-primary-foreground">
              Solicitar Serviço
            </Button>
          </a>
        </div>
      </div>
    </section>
  )
}
