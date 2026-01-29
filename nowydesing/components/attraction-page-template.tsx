"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import { ArrowRight, ArrowLeft, Phone, Clock, Users, Shield, CheckCircle } from "lucide-react"
import type { LucideIcon } from "lucide-react"

interface AttractionPageProps {
  name: string
  subtitle: string
  heroTitle?: string
  description: string[]
  features: {
    icon: LucideIcon
    title: string
    description: string
  }[]
  highlights: string[]
  duration?: string
  players?: string
  age?: string
  price?: string
  color: "primary" | "secondary"
}

export function AttractionPageTemplate({
  name,
  subtitle,
  heroTitle,
  description,
  features,
  highlights,
  duration,
  players,
  age,
  price,
  color
}: AttractionPageProps) {
  const colorClass = color === "primary" ? "text-primary" : "text-secondary"
  const bgColorClass = color === "primary" ? "bg-primary" : "bg-secondary"
  const bgColorLightClass = color === "primary" ? "bg-primary/10" : "bg-secondary/10"

  return (
    <div className="pt-24">
      {/* Hero Section */}
      <section className="py-24 bg-muted/20 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className={`absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] ${color === 'primary' ? 'from-primary/10' : 'from-secondary/10'} via-transparent to-transparent`} />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Link 
              href="/#atrakcje" 
              className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground mb-8 transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              Powrót do atrakcji
            </Link>

            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <span className={`inline-block text-sm font-semibold uppercase tracking-wider mb-4 ${colorClass}`}>
                  {subtitle}
                </span>
                <h1 
                  className="text-5xl md:text-6xl font-bold mb-6 text-foreground"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  {name}
                </h1>
                <div className="space-y-4 text-muted-foreground leading-relaxed">
                  {description.map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
                </div>

                <div className="flex flex-col sm:flex-row gap-4 mt-8">
                  <Button 
                    asChild 
                    size="lg" 
                    className={`${bgColorClass} hover:opacity-90 text-white group`}
                  >
                    <Link href="/rezerwacja">
                      Zarezerwuj
                      <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </Button>
                  <Button 
                    asChild 
                    size="lg" 
                    variant="outline"
                    className="border-border hover:bg-card bg-transparent"
                  >
                    <a href="tel:+48530535581">
                      <Phone className="mr-2 h-5 w-5" />
                      Zadzwoń
                    </a>
                  </Button>
                </div>
              </div>

              {/* Info Cards */}
              <div className="grid grid-cols-2 gap-4">
                {duration && (
                  <div className="p-6 rounded-xl bg-card border border-border">
                    <Clock className={`h-8 w-8 mb-3 ${colorClass}`} />
                    <p className="text-sm text-muted-foreground mb-1">Czas trwania</p>
                    <p className="font-semibold text-foreground">{duration}</p>
                  </div>
                )}
                {players && (
                  <div className="p-6 rounded-xl bg-card border border-border">
                    <Users className={`h-8 w-8 mb-3 ${colorClass}`} />
                    <p className="text-sm text-muted-foreground mb-1">Liczba graczy</p>
                    <p className="font-semibold text-foreground">{players}</p>
                  </div>
                )}
                {age && (
                  <div className="p-6 rounded-xl bg-card border border-border">
                    <Shield className={`h-8 w-8 mb-3 ${colorClass}`} />
                    <p className="text-sm text-muted-foreground mb-1">Wiek</p>
                    <p className="font-semibold text-foreground">{age}</p>
                  </div>
                )}
                {price && (
                  <div className="p-6 rounded-xl bg-card border border-border">
                    <span className={`text-2xl font-bold ${colorClass}`}>PLN</span>
                    <p className="text-sm text-muted-foreground mb-1">Cena od</p>
                    <p className="font-semibold text-foreground">{price}</p>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-16"
          >
            <h2 
              className="text-4xl md:text-5xl font-bold mb-6 text-foreground"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              Co oferujemy?
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 * index }}
                className="p-6 rounded-xl bg-card border border-border hover:border-primary/30 transition-colors"
              >
                <div className={`w-12 h-12 rounded-lg ${bgColorLightClass} flex items-center justify-center mb-4`}>
                  <feature.icon className={`h-6 w-6 ${colorClass}`} />
                </div>
                <h3 
                  className="text-lg font-semibold text-foreground mb-2"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  {feature.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Highlights Section */}
      <section className="py-24 bg-muted/20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <h2 
                className="text-4xl md:text-5xl font-bold mb-8 text-foreground"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                Dlaczego warto?
              </h2>
              <ul className="space-y-4">
                {highlights.map((highlight, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle className={`h-6 w-6 flex-shrink-0 mt-0.5 ${colorClass}`} />
                    <span className="text-muted-foreground">{highlight}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="aspect-video bg-card rounded-xl border border-border flex items-center justify-center"
            >
              <span className="text-muted-foreground">Zdjęcie atrakcji</span>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-card border-t border-border">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 
              className="text-4xl md:text-5xl font-bold mb-6 text-foreground"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              Zarezerwuj {name} już dziś!
            </h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Skontaktuj się z nami, aby zarezerwować termin lub dowiedzieć się więcej o ofercie.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button 
                asChild 
                size="lg" 
                className={`${bgColorClass} hover:opacity-90 text-white group px-8`}
              >
                <Link href="/rezerwacja">
                  Zarezerwuj online
                  <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
              <Button 
                asChild 
                size="lg" 
                variant="outline"
                className="border-border hover:bg-muted px-8 bg-transparent"
              >
                <Link href="/cennik">
                  Zobacz cennik
                </Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
