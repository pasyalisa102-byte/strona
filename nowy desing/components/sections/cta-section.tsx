"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import { ArrowRight, Phone } from "lucide-react"

export function CTASection() {
  return (
    <section className="py-24 bg-card border-t border-border relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mx-auto text-center"
        >
          <h2 
            className="text-4xl md:text-5xl font-bold mb-6 text-foreground"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            Gotowy na niezapomnianą przygodę?
          </h2>
          <p className="text-lg text-muted-foreground mb-10 leading-relaxed">
            Zarezerwuj termin już dziś i poczuj adrenalinę w LaserCity Lublin. 
            Zadzwoń lub napisz – pomożemy zorganizować idealną imprezę!
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button 
              asChild 
              size="lg" 
              className="bg-primary hover:bg-primary/90 text-primary-foreground group px-8 h-14 text-lg"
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
              className="border-border hover:bg-muted hover:text-foreground group px-8 h-14 text-lg bg-transparent"
            >
              <a href="tel:+48530535581">
                <Phone className="mr-2 h-5 w-5" />
                +48 530 535 581
              </a>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
