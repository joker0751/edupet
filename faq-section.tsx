import { Button } from "@/components/ui/button"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

const faqs = [
  {
    question: "Como agendo um serviço?",
    answer:
      "Você pode agendar pelo WhatsApp +55 16 99232-0582. Basta enviar uma mensagem com seus dados e preferências.",
  },
  {
    question: "Qual o preço dos serviços?",
    answer: "Banho e tosa custam R$60. Busca e entrega a partir de R$10. Valores podem variar por porte do animal.",
  },
  {
    question: "Atendem filhotes?",
    answer: "Sim! Atendemos filhotes com produtos e métodos adequados para a idade deles. O valor é R$55.",
  },
  {
    question: "Que garantias vocês oferecem?",
    answer: "Usamos produtos recomendados e hipoalergênicos, equipe treinada e ambiente limpo e seguro para seu pet.",
  },
  {
    question: "Posso remarcar o agendamento?",
    answer:
      "Sim, você pode remarcar. Favor avisar com antecedência mínima de 24 horas para evitar taxa de cancelamento.",
  },
  {
    question: "Como funciona a busca e entrega?",
    answer:
      "Buscamos seu pet no endereço, realizamos o serviço e devolvemos no horário combinado. Taxa a partir de R$10 dependendo da região.",
  },
  {
    question: "Quais formas de pagamento são aceitas?",
    answer: "Aceitamos dinheiro, PIX e cartões de débito/crédito. O pagamento é realizado na entrega do pet.",
  },
  {
    question: "Qual a política de cancelamento?",
    answer: "Cancelamentos com menos de 24h de antecedência estão sujeitos à taxa de 50% do valor do serviço.",
  },
]

export function FAQSection() {
  return (
    <section id="faq" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Perguntas Frequentes</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">Tire suas dúvidas sobre nossos serviços</p>
          </div>

          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="border border-border rounded-lg px-6">
                <AccordionTrigger className="text-left font-medium text-foreground hover:text-primary">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>

          <div className="mt-12 text-center">
            <p className="text-muted-foreground mb-4">Não encontrou sua resposta?</p>
            <a href="https://wa.me/5516992320582" target="_blank" rel="noopener noreferrer">
              <Button className="bg-primary hover:bg-accent text-primary-foreground">Fale Conosco no WhatsApp</Button>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
