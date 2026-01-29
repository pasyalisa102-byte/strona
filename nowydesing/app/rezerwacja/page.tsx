"use client"

import { motion } from "framer-motion"
import { Phone, Mail, Clock, Info } from "lucide-react"
import { Button } from "@/components/ui/button"
import type { Metadata } from "next"

export default function RezerwacjaPage() {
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
              Rezerwacja
            </span>
            <h1 
              className="text-5xl md:text-6xl font-bold mb-6 text-foreground"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              Zarezerwuj termin
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Skontaktuj się z nami telefonicznie lub mailowo, aby zarezerwować termin wizyty w LaserCity Lublin.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Options */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="grid md:grid-cols-2 gap-6 mb-12"
            >
              {/* Phone */}
              <div className="p-8 rounded-xl bg-card border border-border text-center hover:border-primary/30 transition-colors">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                  <Phone className="h-8 w-8 text-primary" />
                </div>
                <h2 className="text-xl font-bold text-foreground mb-2" style={{ fontFamily: 'var(--font-heading)' }}>
                  Zadzwoń do nas
                </h2>
                <p className="text-muted-foreground mb-6">
                  Najszybszy sposób na rezerwację
                </p>
                <Button asChild size="lg" className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
                  <a href="tel:+48530535581">
                    +48 530 535 581
                  </a>
                </Button>
              </div>

              {/* Email */}
              <div className="p-8 rounded-xl bg-card border border-border text-center hover:border-secondary/30 transition-colors">
                <div className="w-16 h-16 rounded-full bg-secondary/10 flex items-center justify-center mx-auto mb-6">
                  <Mail className="h-8 w-8 text-secondary" />
                </div>
                <h2 className="text-xl font-bold text-foreground mb-2" style={{ fontFamily: 'var(--font-heading)' }}>
                  Napisz do nas
                </h2>
                <p className="text-muted-foreground mb-6">
                  Odpowiemy najszybciej jak to możliwe
                </p>
                <Button asChild size="lg" variant="outline" className="w-full border-border hover:bg-muted bg-transparent">
                  <a href="mailto:biuro@lasercity.pl">
                    biuro@lasercity.pl
                  </a>
                </Button>
              </div>
            </motion.div>

            {/* Info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="p-6 rounded-xl bg-card border border-border"
            >
              <div className="flex items-start gap-4">
                <Info className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-foreground mb-2">Informacje o rezerwacji</h3>
                  <ul className="text-muted-foreground text-sm space-y-2">
                    <li>• Rezerwacja jest zalecana, szczególnie w weekendy i przy większych grupach</li>
                    <li>• Potwierdzenie rezerwacji wymaga wpłaty zadatku</li>
                    <li>• W przypadku rezygnacji prosimy o kontakt minimum 24h przed planowaną wizytą</li>
                    <li>• Dla imprez firmowych i większych grup przygotowujemy indywidualne oferty</li>
                  </ul>
                </div>
              </div>
            </motion.div>

            {/* Opening Hours */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mt-6 p-6 rounded-xl bg-card border border-border"
            >
              <div className="flex items-start gap-4">
                <Clock className="h-6 w-6 text-secondary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-foreground mb-2">Godziny otwarcia</h3>
                  <div className="text-muted-foreground text-sm grid grid-cols-2 gap-2">
                    <span>Poniedziałek - Czwartek</span>
                    <span>8:00 - 20:00</span>
                    <span>Piątek</span>
                    <span>8:00 - 21:00</span>
                    <span>Sobota</span>
                    <span>9:00 - 22:00</span>
                    <span>Niedziela</span>
                    <span>10:00 - 20:00</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  )
}
