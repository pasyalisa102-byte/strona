"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowRight, Cake, Building2, GraduationCap, Heart, BookOpen } from "lucide-react"

const events = [
  {
    icon: Cake,
    name: "Urodziny",
    description: "Niezapomniane urodziny dla dzieci, młodzieży i dorosłych. Gry, catering i profesjonalna obsługa.",
    href: "/urodziny"
  },
  {
    icon: Building2,
    name: "Imprezy firmowe",
    description: "Integracja, team building i szkolenia. Idealne miejsce na wydarzenia firmowe.",
    href: "/imprezy-firmowe"
  },
  {
    icon: GraduationCap,
    name: "Wycieczki szkolne",
    description: "Atrakcyjne wycieczki dla grup szkolnych. Edukacja przez zabawę.",
    href: "/wycieczki-szkolne"
  },
  {
    icon: Heart,
    name: "Wieczory kawalerskie i panieńskie",
    description: "Świętuj przed ślubem z przyjaciółmi. Niezapomniana zabawa gwarantowana.",
    href: "/wieczor-panienski-i-kawalerski"
  },
  {
    icon: BookOpen,
    name: "Organizacja szkoleń",
    description: "Profesjonalna przestrzeń na szkolenia i warsztaty firmowe.",
    href: "/szkolenia"
  }
]

export function EventsSection() {
  return (
    <section className="py-24 bg-muted/20">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-sm font-semibold text-secondary uppercase tracking-wider mb-4">
            Gotowe scenariusze
          </span>
          <h2 
            className="text-4xl md:text-5xl font-bold mb-6 text-foreground"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            Organizuj z nami wydarzenia
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Dodatkowo oferujemy możliwość zorganizowania imprezy w altanie z grillem. 
            LaserCity Lublin to idealne miejsce na aktywną zabawę i integrację.
          </p>
        </motion.div>

        {/* Events Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {events.map((event, index) => (
            <motion.div
              key={event.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 * index }}
            >
              <Link 
                href={event.href}
                className="group flex items-start gap-4 p-6 rounded-xl bg-card border border-border hover:border-secondary/50 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-lg bg-secondary/10 flex items-center justify-center flex-shrink-0">
                  <event.icon className="h-6 w-6 text-secondary" />
                </div>
                <div className="flex-1">
                  <h3 
                    className="text-lg font-bold text-foreground mb-2 group-hover:text-secondary transition-colors"
                    style={{ fontFamily: 'var(--font-heading)' }}
                  >
                    {event.name}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {event.description}
                  </p>
                </div>
                <ArrowRight className="h-5 w-5 text-muted-foreground group-hover:text-secondary group-hover:translate-x-1 transition-all flex-shrink-0 mt-1" />
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
