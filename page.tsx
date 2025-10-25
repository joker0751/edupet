import { Hero } from "@/components/hero"
import { ServicesOverview } from "@/components/services-overview"
import { PricingSection } from "@/components/pricing-section"
import { AboutSection } from "@/components/about-section"
import { TestimonialsSection } from "@/components/testimonials-section"
import { BookingSection } from "@/components/booking-section"
import { FAQSection } from "@/components/faq-section"
import { ContactSection } from "@/components/contact-section"
import { WhatsAppFloat } from "@/components/whatsapp-float"

export const metadata = {
  title: "Eduardo Pet Shop — Banho e Tosa com Busca e Entrega em Franca",
  description:
    "Banho e Tosa profissional em Franca: R$60, busca e entrega a partir de R$10. Agende pelo WhatsApp +55 16 99232-0582.",
  keywords: "banho e tosa Franca, pet shop Franca, busca e entrega pet, banho pet R$60",
}

export default function Home() {
  return (
    <>
      <main className="min-h-screen">
        <Hero />
        <ServicesOverview />
        <AboutSection />
        <PricingSection />
        <TestimonialsSection />
        <BookingSection />
        <FAQSection />
        <ContactSection />
      </main>
      <WhatsAppFloat />
    </>
  )
}
