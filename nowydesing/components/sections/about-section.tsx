"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, Zap, Users, Trophy, Shield } from "lucide-react"
import { motion } from "framer-motion"

const features = [
  {
    icon: Zap,
    title: "6 Atrakcji",
    description: "Laser Tag, Laser Shot, Laser Maze, Magic Boxes, Paintball i Strefa VR"
  },
  {
    icon: Users,
    title: "Dla wszystkich",
    description: "Atrakcje dla dzieci, młodzieży i dorosłych"
  },
  {
    icon: Trophy,
    title: "10+ lat doświadczenia",
    description: "Profesjonalna obsługa i najwyższa jakość usług"
  },
  {
    icon: Shield,
    title: "Bezpieczeństwo",
    description: "Bezpieczny sprzęt i nadzór instruktorów"
  }
]

export function AboutSection() {
  return (
    <section id="o-nas" className="py-24 bg-muted/20">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-block text-sm font-semibold text-primary uppercase tracking-wider mb-4">
              O nas
            </span>
            <h2 
              className="text-4xl md:text-5xl font-bold mb-6 text-foreground text-balance"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              Witaj w laserowym centrum rozrywki!
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                LaserCity Lublin to obowiązkowy punkt na mapie atrakcji w Lublinie, idealny dla wszystkich szukających niezapomnianych wrażeń i emocji podczas zabawy.
              </p>
              <p>
                Jako pierwsze na Lubelszczyźnie Laserowe Centrum Rozrywki oferujemy 6 różnorodnych atrakcji, które sprawdzą zarówno sprawność fizyczną, jak i umiejętności logicznego myślenia: <strong className="text-foreground">LaserTag – Paintball Laserowy, Laser Shot – Laserowa Strzelnica, LaserMaze – Laserowy Labirynt, Magic Boxes – Saper Box lub Nuclear Box, Paintball Tradycyjny oraz Strefa VR – Wirtualna Rzeczywistość.</strong>
              </p>
              <p>
                W LaserCity Lublin każdy znajdzie coś dla siebie – atrakcji mogą doświadczać zarówno dzieci, młodzież, jak i dorośli. To idealne miejsce na urodziny, wycieczkę szkolną, spotkania ze znajomymi, integracje firmowe, wieczór panieński lub kawalerski i aktywną zabawę w Lublinie.
              </p>
            </div>
            <Button 
              asChild 
              className="mt-8 bg-primary hover:bg-primary/90 text-primary-foreground group"
            >
              <Link href="/cennik">
                Sprawdź cennik
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
          </motion.div>

          {/* Features Grid */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="grid grid-cols-2 gap-4"
          >
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 * index }}
                className="p-6 rounded-xl bg-card border border-border hover:border-primary/50 transition-colors group"
              >
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground mb-2" style={{ fontFamily: 'var(--font-heading)' }}>
                  {feature.title}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
