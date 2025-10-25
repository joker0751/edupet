import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Check } from "lucide-react"

const pricingPlans = [
  {
    name: "Banho e Tosa",
    price: "R$60",
    description: "Serviço completo",
    features: [
      "Banho completo",
      "Tosa higiênica ou estilosa",
      "Escovação",
      "Perfume",
      "Corte de unhas",
      "Limpeza de orelhas",
    ],
  },
  {
    name: "Filhotes",
    price: "R$55",
    description: "Cuidado especial",
    features: ["Banho suave", "Produtos específicos", "Procedimento seguro", "Tempo extra de cuidado"],
  },
]

const deliveryPrices = [
  { area: "Centro", price: "R$10" },
  { area: "Paulistano", price: "R$10-15" },
  { area: "Santo Agostinho", price: "R$10-15" },
]

export function PricingSection() {
  return (
    <section id="precos" className="py-20 bg-muted">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Preços e Pacotes</h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Valores transparentes e justos para cuidar do seu pet com qualidade.
          </p>
        </div>

        {/* Main Pricing Cards */}
        <div className="grid md:grid-cols-2 gap-6 mb-12 max-w-4xl mx-auto">
          {pricingPlans.map((plan, index) => (
            <Card key={index} className="border-border">
              <CardHeader>
                <CardTitle className="text-2xl">{plan.name}</CardTitle>
                <div className="mt-4">
                  <span className="text-4xl font-bold text-primary">{plan.price}</span>
                </div>
                <p className="text-sm text-muted-foreground mt-2">{plan.description}</p>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
                <a href="https://wa.me/5516992320582" target="_blank" rel="noopener noreferrer" className="block mt-6">
                  <Button className="w-full bg-primary hover:bg-accent text-primary-foreground">Agendar Agora</Button>
                </a>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Delivery Pricing */}
        <Card className="border-border max-w-2xl mx-auto">
          <CardHeader>
            <CardTitle className="text-2xl">Busca e Entrega</CardTitle>
            <p className="text-muted-foreground">Transporte seguro porta a porta</p>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {deliveryPrices.map((item, index) => (
                <div
                  key={index}
                  className="flex justify-between items-center py-2 border-b border-border last:border-0"
                >
                  <span className="text-foreground font-medium">{item.area}</span>
                  <span className="text-primary font-bold">{item.price}</span>
                </div>
              ))}
            </div>
            <p className="text-sm text-muted-foreground mt-4">
              * Valores podem variar por porte e condição do animal. Consulte antes do agendamento.
            </p>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
