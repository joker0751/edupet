import { Card, CardContent } from "@/components/ui/card"
import { Star } from "lucide-react"

const testimonials = [
  {
    name: "Carla M.",
    text: "O Eduardo cuida do Thor como se fosse da família. Super recomendo!",
    rating: 5,
  },
  {
    name: "João V.",
    text: "Busca e entrega pontual e serviço impecável.",
    rating: 5,
  },
  {
    name: "Maria S.",
    text: "Minha cachorrinha sempre volta linda e cheirosa. Profissional excelente!",
    rating: 5,
  },
]

export function TestimonialsSection() {
  return (
    <section id="depoimentos" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">O Que Falam Sobre Nós</h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            A satisfação dos nossos clientes é nossa maior recompensa.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="border-border">
              <CardContent className="p-6">
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-secondary text-secondary" />
                  ))}
                </div>
                <p className="text-foreground leading-relaxed mb-4">"{testimonial.text}"</p>
                <p className="text-sm font-medium text-muted-foreground">— {testimonial.name}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-muted-foreground">
            Envie seu depoimento pelo WhatsApp e ajude outros tutores a conhecerem nosso trabalho!
          </p>
        </div>
      </div>
    </section>
  )
}
