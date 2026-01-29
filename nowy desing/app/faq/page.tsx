"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import { Phone, Mail } from "lucide-react"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import type { Metadata } from "next"

const faqData = [
  {
    question: "Czym jest Laser Tag?",
    answer: "Laser Tag to gra zespołowa. Uczestnicy dostają kamizelki z czujnikami i bezpieczne karabiny laserowe. Celem jest zdobywanie punktów poprzez trafianie przeciwników."
  },
  {
    question: "Czy laser jest bezpieczny dla oczu i zdrowia?",
    answer: "Tak. Używany sprzęt emituje całkowicie bezpieczną dla dzieci i dorosłych wiązkę podczerwieni."
  },
  {
    question: "Jak ubrać się na Laser Tag?",
    answer: "Najlepiej wygodnie. Sportowe buty, spodnie i koszulka w zupełności wystarczą. Warto unikać jasnych ubrań, bo mogą być bardziej widoczne na arenie."
  },
  {
    question: "Ile trwa jedna gra w Laser Tag?",
    answer: "Jedna rozgrywka trwa 20 minut intensywnej gry na arenie. Przed grą jest krótkie szkolenie, wyjaśnienie zasad gry, wybór drużyn (w przypadku gry drużynowej) oraz ubranie w kamizelki – ok. 10 minut. Dlatego rezerwując 1 grę zarezerwuj ok. 30 minut."
  },
  {
    question: "Ile osób może grać w Laser Tag?",
    answer: "Jednocześnie może grać od 2 do 24 osób."
  },
  {
    question: "Czy Laser Tag boli?",
    answer: "Nie. Nie ma tu kulek ani fizycznych trafień. Trafienie to tylko sygnał z czujnika i zapisany punkt."
  },
  {
    question: "Gdzie odbywa się gra w Laser Tag?",
    answer: "Gra odbywa się na specjalnie przygotowanej, zaciemnionej arenie o powierzchni 400 m² z przeszkodami, muzyką i efektami świetlnymi."
  },
  {
    question: "Czy po grze dostępne są statystyki?",
    answer: "Tak. Po każdej grze uczestnicy mogą zobaczyć szczegółowe statystyki na ekranie. Widać liczbę trafień, utraconych żyć, celność, zdobyte punkty i wyniki drużyn."
  },
  {
    question: "Czy organizujecie urodziny?",
    answer: "Tak. Organizujemy urodziny dla dzieci, młodzieży i dorosłych. Zapewniamy gry, możliwość cateringu, profesjonalną obsługę i przestrzeń do świętowania."
  },
  {
    question: "Czy można zorganizować imprezę okolicznościową?",
    answer: "Oczywiście. Organizujemy imprezy firmowe, integracje, wieczory kawalerskie, panieńskie, chrzciny, komunie, szkolenia i inne wydarzenia."
  },
  {
    question: "Czy jest dostępny parking?",
    answer: "Tak. Na miejscu dostępny jest parking dla klientów."
  },
  {
    question: "Czy można kupić voucher?",
    answer: "Tak. Oferujemy vouchery prezentowe, które można doładować dowolną kwotą. Świetnie sprawdzają się jako prezent na różne okazje."
  },
  {
    question: "Czy na miejscu są dostępne toalety?",
    answer: "Tak. Na miejscu znajdują się toalety dla klientów."
  },
  {
    question: "Czy ktoś czuwa nad przebiegiem gry?",
    answer: "Tak. Każdą grę nadzoruje doświadczony instruktor, który dba o bezpieczeństwo i dobrą zabawę."
  },
  {
    question: "Czy jeśli ktoś gra w to pierwszy raz, czy sobie poradzi?",
    answer: "Jak najbardziej. Przed grą wszystko dokładnie tłumaczymy, a zasady są proste i intuicyjne."
  },
  {
    question: "Czy muszę rezerwować termin z wyprzedzeniem?",
    answer: "Rezerwacja jest zalecana, szczególnie w weekendy i przy większych grupach. Dzięki temu mamy pewność dostępności terminu."
  }
]

export default function FAQPage() {
  return (
    <div className="pt-24">
      {/* Hero Section */}
      <section className="py-16 bg-muted/20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center"
          >
            <span className="inline-block text-sm font-semibold text-primary uppercase tracking-wider mb-4">
              FAQ
            </span>
            <h1 
              className="text-5xl md:text-6xl font-bold mb-6 text-foreground"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              Najczęściej zadawane pytania
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Znajdź odpowiedzi na najczęściej zadawane pytania dotyczące naszych atrakcji i usług.
            </p>
          </motion.div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="max-w-3xl mx-auto"
          >
            <Accordion type="single" collapsible className="space-y-4">
              {faqData.map((faq, index) => (
                <AccordionItem 
                  key={index} 
                  value={`item-${index}`}
                  className="bg-card border border-border rounded-lg px-6 data-[state=open]:border-primary/30"
                >
                  <AccordionTrigger className="text-left font-semibold text-foreground hover:text-primary hover:no-underline py-4">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground pb-4">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </motion.div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-24 bg-card border-t border-border">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 
              className="text-3xl md:text-4xl font-bold mb-6 text-foreground"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              Nie znalazłeś odpowiedzi?
            </h2>
            <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
              Skontaktuj się z nami – chętnie odpowiemy na wszystkie Twoje pytania!
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button 
                asChild 
                size="lg" 
                className="bg-primary hover:bg-primary/90 text-primary-foreground"
              >
                <a href="tel:+48530535581">
                  <Phone className="mr-2 h-5 w-5" />
                  +48 530 535 581
                </a>
              </Button>
              <Button 
                asChild 
                size="lg" 
                variant="outline"
                className="border-border hover:bg-muted bg-transparent"
              >
                <a href="mailto:biuro@lasercity.pl">
                  <Mail className="mr-2 h-5 w-5" />
                  biuro@lasercity.pl
                </a>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
