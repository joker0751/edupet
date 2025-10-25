import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Phone, MapPin, Clock, MessageCircle } from "lucide-react"

export function ContactSection() {
  return (
    <section id="contato" className="py-20 bg-muted">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Fale Conosco</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Entre em contato e agende o melhor para seu pet
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Contact Info */}
            <div className="space-y-6">
              <Card className="border-border">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Phone className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-2">WhatsApp</h3>
                      <p className="text-muted-foreground mb-3">+55 16 99232-0582</p>
                      <a href="https://wa.me/5516992320582" target="_blank" rel="noopener noreferrer">
                        <Button size="sm" className="bg-primary hover:bg-accent text-primary-foreground">
                          <MessageCircle className="w-4 h-4 mr-2" />
                          Chamar no WhatsApp
                        </Button>
                      </a>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-border">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-2">Endereço</h3>
                      <p className="text-muted-foreground mb-3">
                        Rua Modestino Gomes, 1275
                        <br />
                        Santo Agostinho, Franca/SP
                      </p>
                      <a
                        href="https://www.google.com/maps/search/?api=1&query=Rua+Modestino+Gomes+1275+Franca+SP"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Button size="sm" variant="outline">
                          Ver no Mapa
                        </Button>
                      </a>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-border">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Clock className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-2">Horário de Funcionamento</h3>
                      <p className="text-muted-foreground">
                        Segunda a Sábado
                        <br />
                        8h às 18h
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Map */}
            <div className="relative h-[400px] md:h-full min-h-[400px] rounded-lg overflow-hidden">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3720.8!2d-47.4!3d-20.53!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjDCsDMxJzQ4LjAiUyA0N8KwMjQnMDAuMCJX!5e0!3m2!1spt-BR!2sbr!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Localização Eduardo Pet Shop"
              ></iframe>
            </div>
          </div>

          {/* Policies */}
          <Card className="border-border mt-12">
            <CardContent className="p-6">
              <h3 className="text-xl font-semibold text-foreground mb-4">Políticas</h3>
              <div className="space-y-3 text-muted-foreground leading-relaxed">
                <p>• Cancelamentos com menos de 24h estão sujeitos à taxa de 50% do valor do serviço.</p>
                <p>
                  • Para pets com comportamento agressivo ou necessidade de sedação, será discutido custo adicional.
                </p>
                <p>• Fotos e dados poderão ser usados para divulgação com consentimento.</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
