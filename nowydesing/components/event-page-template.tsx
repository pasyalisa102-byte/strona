"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import { ArrowRight, ArrowLeft, Phone, CheckCircle, Type as type, LucideIcon } from "lucide-react"

interface EventPageProps {
  name: string
  subtitle: string
  description: string[]
  includes: string[]
  whyUs: {
    icon: LucideIcon
    title: string
    description: string
  }[]
  attractions?: string[]
}

export function EventPageTemplate({
  name,
  subtitle,
  description,
  includes,
  whyUs,
  attractions
}: EventPageProps) {
  return (
    <div className="pt-24">
      {/* Hero Section */}
      <section className="py-24 bg-muted/20 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-secondary/10 via-transparent to-transparent" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Link 
              href="/" 
              className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground mb-8 transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              Powrót do strony głównej
            </Link>

            <div className="max-w-3xl">
              <span className="inline-block text-sm font-semibold text-secondary uppercase tracking-wider mb-4">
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
                  className="bg-secondary hover:bg-secondary/90 text-secondary-foreground group"
                >
                  <Link href="/rezerwacja">
                    Zarezerwuj termin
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
                    Zadzwoń po szczegóły
                  </a>
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* What's Included Section */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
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
                Co oferujemy?
              </h2>
              <ul className="space-y-4">
                {includes.map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle className="h-6 w-6 flex-shrink-0 mt-0.5 text-secondary" />
                    <span className="text-muted-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            {attractions && attractions.length > 0 && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <h2 
                  className="text-4xl md:text-5xl font-bold mb-8 text-foreground"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  Dostępne atrakcje
                </h2>
                <ul className="space-y-3">
                  {attractions.map((attraction, index) => (
                    <li key={index} className="flex items-center gap-3 p-4 rounded-lg bg-card border border-border">
                      <div className="w-2 h-2 rounded-full bg-primary" />
                      <span className="text-foreground font-medium">{attraction}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            )}
          </div>
        </div>
      </section>

      {/* Why Us Section */}
      <section className="py-24 bg-muted/20">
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
              Dlaczego LaserCity?
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {whyUs.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 * index }}
                className="p-6 rounded-xl bg-card border border-border"
              >
                <div className="w-12 h-12 rounded-lg bg-secondary/10 flex items-center justify-center mb-4">
                  <item.icon className="h-6 w-6 text-secondary" />
                </div>
                <h3 
                  className="text-lg font-semibold text-foreground mb-2"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  {item.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            ))}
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
              Zaplanuj {name.toLowerCase()} z nami!
            </h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Skontaktuj się z nami, aby omówić szczegóły i zarezerwować idealny termin.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button 
                asChild 
                size="lg" 
                className="bg-secondary hover:bg-secondary/90 text-secondary-foreground group px-8"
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
