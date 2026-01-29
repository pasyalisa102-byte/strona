"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowRight, Target, Crosshair, Grid3X3, Box, Headset, Paintbrush } from "lucide-react"

const attractions = [
  {
    icon: Target,
    name: "Laser Tag",
    subtitle: "Paintball Laserowy",
    description: "Gra zespołowa na zaciemnionej arenie 400m² z przeszkodami, muzyką i efektami świetlnymi. Bezpieczne karabiny laserowe i kamizelki z czujnikami.",
    href: "/laser-tag",
    color: "primary"
  },
  {
    icon: Crosshair,
    name: "Laser Shot",
    subtitle: "Laserowa Strzelnica",
    description: "Sprawdź swoją celność na profesjonalnej strzelnicy laserowej. Różne tryby gry i poziomy trudności.",
    href: "/laser-shot",
    color: "secondary"
  },
  {
    icon: Grid3X3,
    name: "Laser Maze",
    subtitle: "Laserowy Labirynt",
    description: "Poczuj się jak w filmie szpiegowskim! Przebiegnij przez labirynt laserowych wiązek bez dotykania ich.",
    href: "/laser-maze",
    color: "primary"
  },
  {
    icon: Box,
    name: "Nuclear Box",
    subtitle: "Magiczna Walizka",
    description: "Zagadkowa walizka pełna logicznych łamigłówek. Rozwiąż wszystkie zagadki w określonym czasie!",
    href: "/nuclear-box",
    color: "secondary"
  },
  {
    icon: Headset,
    name: "Strefa VR",
    subtitle: "Wirtualna Rzeczywistość",
    description: "Zanurz się w świecie wirtualnej rzeczywistości. Gry, symulatory i niesamowite doświadczenia VR.",
    href: "/strefa-vr",
    color: "primary"
  },
  {
    icon: Paintbrush,
    name: "Paintball",
    subtitle: "Tradycyjny Paintball",
    description: "Klasyczny paintball dla miłośników adrenaliny. Profesjonalny sprzęt i różnorodne scenariusze gier.",
    href: "/paintball",
    color: "secondary"
  }
]

export function AttractionsSection() {
  return (
    <section id="atrakcje" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-sm font-semibold text-primary uppercase tracking-wider mb-4">
            Nasza Oferta
          </span>
          <h2 
            className="text-4xl md:text-5xl font-bold mb-6 text-foreground"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            Dostępny zakres naszych usług
          </h2>
          <p className="text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            W <strong className="text-foreground">LaserCity Lublin</strong> znajdziesz 6 wyjątkowych atrakcji. 
            Atrakcje można przetestować indywidualnie, w grupach lub podczas organizacji różnego rodzaju wydarzeń.
          </p>
        </motion.div>

        {/* Attractions Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {attractions.map((attraction, index) => (
            <motion.div
              key={attraction.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 * index }}
            >
              <Link 
                href={attraction.href}
                className="group block h-full p-6 rounded-xl bg-card border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5"
              >
                <div className={`w-14 h-14 rounded-lg flex items-center justify-center mb-4 ${
                  attraction.color === 'primary' 
                    ? 'bg-primary/10 text-primary' 
                    : 'bg-secondary/10 text-secondary'
                }`}>
                  <attraction.icon className="h-7 w-7" />
                </div>
                <h3 
                  className="text-xl font-bold text-foreground mb-1 group-hover:text-primary transition-colors"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  {attraction.name}
                </h3>
                <p className={`text-sm font-medium mb-3 ${
                  attraction.color === 'primary' ? 'text-primary' : 'text-secondary'
                }`}>
                  {attraction.subtitle}
                </p>
                <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                  {attraction.description}
                </p>
                <div className="flex items-center text-sm font-medium text-primary group-hover:translate-x-1 transition-transform">
                  Dowiedz się więcej
                  <ArrowRight className="ml-2 h-4 w-4" />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
