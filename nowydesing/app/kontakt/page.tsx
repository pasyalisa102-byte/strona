"use client"

import { motion } from "framer-motion"
import { Phone, Mail, MapPin, Clock, Facebook, Instagram, Youtube } from "lucide-react"
import type { Metadata } from "next"

export default function KontaktPage() {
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
              Kontakt
            </span>
            <h1 
              className="text-5xl md:text-6xl font-bold mb-6 text-foreground"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              Skontaktuj się z nami
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Masz pytania? Chcesz zarezerwować termin? Skontaktuj się z nami – chętnie pomożemy!
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Info */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="p-6 rounded-xl bg-card border border-border text-center"
            >
              <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <MapPin className="h-7 w-7 text-primary" />
              </div>
              <h3 className="font-semibold text-foreground mb-2" style={{ fontFamily: 'var(--font-heading)' }}>
                Adres
              </h3>
              <p className="text-muted-foreground text-sm">
                ul. Bursaki 6D<br />
                20-150 Lublin
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="p-6 rounded-xl bg-card border border-border text-center"
            >
              <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <Phone className="h-7 w-7 text-primary" />
              </div>
              <h3 className="font-semibold text-foreground mb-2" style={{ fontFamily: 'var(--font-heading)' }}>
                Telefon
              </h3>
              <a href="tel:+48530535581" className="text-muted-foreground text-sm hover:text-primary transition-colors">
                +48 530 535 581
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="p-6 rounded-xl bg-card border border-border text-center"
            >
              <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <Mail className="h-7 w-7 text-primary" />
              </div>
              <h3 className="font-semibold text-foreground mb-2" style={{ fontFamily: 'var(--font-heading)' }}>
                Email
              </h3>
              <a href="mailto:biuro@lasercity.pl" className="text-muted-foreground text-sm hover:text-primary transition-colors">
                biuro@lasercity.pl
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="p-6 rounded-xl bg-card border border-border text-center"
            >
              <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <Clock className="h-7 w-7 text-primary" />
              </div>
              <h3 className="font-semibold text-foreground mb-2" style={{ fontFamily: 'var(--font-heading)' }}>
                Godziny otwarcia
              </h3>
              <div className="text-muted-foreground text-sm space-y-1">
                <p>Pon.-Czw. 8:00-20:00</p>
                <p>Piątek 8:00-21:00</p>
                <p>Sobota 9:00-22:00</p>
                <p>Niedziela 10:00-20:00</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Map & Social */}
      <section className="py-24 bg-muted/20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Map placeholder */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <h2 
                className="text-3xl font-bold mb-6 text-foreground"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                Jak do nas trafić?
              </h2>
              <div className="aspect-video bg-card rounded-xl border border-border flex items-center justify-center overflow-hidden">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2498.523!2d22.5421!3d51.2362!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNTHCsDE0JzEwLjMiTiAyMsKwMzInMzEuNiJF!5e0!3m2!1spl!2spl!4v1"
                  className="w-full h-full"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Mapa dojazdu do LaserCity Lublin"
                />
              </div>
              <p className="text-muted-foreground text-sm mt-4">
                Znajdujemy się przy ul. Bursaki 6D w Lublinie. Na miejscu dostępny jest bezpłatny parking dla klientów.
              </p>
            </motion.div>

            {/* Social & Bank */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="space-y-8"
            >
              {/* Social Media */}
              <div>
                <h2 
                  className="text-3xl font-bold mb-6 text-foreground"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  Obserwuj nas
                </h2>
                <div className="flex items-center gap-4">
                  <a 
                    href="https://facebook.com" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="w-14 h-14 rounded-full bg-card border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors"
                    aria-label="Facebook"
                  >
                    <Facebook className="h-6 w-6" />
                  </a>
                  <a 
                    href="https://instagram.com" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="w-14 h-14 rounded-full bg-card border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors"
                    aria-label="Instagram"
                  >
                    <Instagram className="h-6 w-6" />
                  </a>
                  <a 
                    href="https://youtube.com" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="w-14 h-14 rounded-full bg-card border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors"
                    aria-label="YouTube"
                  >
                    <Youtube className="h-6 w-6" />
                  </a>
                </div>
              </div>

              {/* Bank Account */}
              <div className="p-6 rounded-xl bg-card border border-border">
                <h3 
                  className="text-xl font-bold mb-4 text-foreground"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  Numer konta do wpłaty zadatku
                </h3>
                <p className="font-mono text-lg text-primary mb-2">
                  37 1870 1045 2078 1080 9545 0001
                </p>
                <p className="text-muted-foreground text-sm">
                  Nest Bank – LaserCity Sp. z o.o.
                </p>
                <p className="text-muted-foreground text-xs mt-4">
                  Tytuł przelewu: imię i nazwisko osoby, na którą zapisana jest rezerwacja, datę imprezy oraz dopisek Lublin!
                </p>
              </div>

              {/* Quick Links */}
              <div className="p-6 rounded-xl bg-card border border-border">
                <h3 
                  className="text-xl font-bold mb-4 text-foreground"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  Regulaminy
                </h3>
                <ul className="space-y-2">
                  <li>
                    <a href="/regulamin" className="text-muted-foreground hover:text-primary transition-colors text-sm">
                      Regulamin LaserCity
                    </a>
                  </li>
                  <li>
                    <a href="/regulamin-paintball" className="text-muted-foreground hover:text-primary transition-colors text-sm">
                      Regulamin Paintball
                    </a>
                  </li>
                  <li>
                    <a href="/polityka-prywatnosci" className="text-muted-foreground hover:text-primary transition-colors text-sm">
                      Polityka Prywatności
                    </a>
                  </li>
                  <li>
                    <a href="/zgoda-paintball" className="text-muted-foreground hover:text-primary transition-colors text-sm">
                      Zgoda na paintball tradycyjny
                    </a>
                  </li>
                </ul>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  )
}
