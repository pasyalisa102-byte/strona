"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import { ArrowRight, ArrowLeft, Phone, CheckCircle, Cake, Clock, Users, Gift, Sparkles, Heart, Mail } from "lucide-react"
import type { Metadata } from "next"

export default function UrodzinyPage() {
  return (
    <div className="pt-24">
      {/* Hero Section */}
      <section className="py-24 bg-muted/20 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Link 
              href="/#scenariusze" 
              className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground mb-8 transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              Powrót do naszej oferty
            </Link>

            <h1 
              className="text-5xl md:text-6xl font-bold mb-6 text-foreground"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              Urodziny
            </h1>
            
            <h2 
              className="text-3xl md:text-4xl font-bold mb-8 text-primary"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              Urodziny w LaserCity – Niezapomniana przygoda dla każdej grupy wiekowej!
            </h2>

            <div className="space-y-6 text-muted-foreground leading-relaxed max-w-4xl">
              <p className="text-lg text-foreground">
                Czy zbliżają się urodziny twojego dziecka, przyjaciela lub może nawet twoje własne? Szukasz wyjątkowego sposobu, aby uczcić ten dzień? LaserCity jest idealnym miejscem na zorganizowanie niezapomnianej imprezy urodzinowej dla każdej grupy wiekowej! Oferujemy szeroki wachlarz atrakcji, które zapewnią niesamowitą zabawę dla wszystkich uczestników.
              </p>
              
              <p>
                Jeśli planujesz urodziny dla swojego dziecka, chcesz, aby ten dzień był pełen radości, zabawy i niezapomnianych wspomnień. W LaserCity zapewniamy idealne środowisko, aby dzieci mogły się swobodnie bawić i cieszyć się dniem swoich urodzin. Naszą fundamentalną rozrywką na urodzinach dzieci jest Laser Tag – Laserowy Paintball. Przed rozgrywką uczestnicy przechodzą szkolenie z zakresu obsługi kamizelek i zasad bezpieczeństwa. Jest to atrakcja, która sprawia uczestnikom zabawy najwięcej radości, ponieważ na Laserowym Paintballu uczestnicy mogą się wyszaleć i naładować pozytywną energią, którą wyrażają szerokimi uśmiechami i podekscytowaniem. Po zakończeniu rozgrywki, gdy nadchodzi czas na sprawdzenie wyników.
              </p>
              
              <p>
                W naszej ofercie organizacji urodzin do dyspozycji są 3 sale urodzinowe, na których przygotowane są stoły i krzesła. Wielkość sali urodzinowej dobierana jest pod kątem ilości uczestników i dostępności sali. Oferujemy Państwu możliwość przygotowania poczęstunku przez nas, zamówienie cateringu/pizzy lub przygotowania przekąsek we własnym zakresie.
              </p>
              
              <p>
                LaserCity udostępnia naczynia m. in. miski różniej wielkości, półmiski, dzbanki na napoje, patery, talerzyki, kubeczki czy sztućce. W lokalu jest również duża lodówka do przechowywania tortów i zimnych przekąsek. Na sali urodzinowej znajdzie się również miejsce dla rodziców przy stoliku kawowym. Dodatkową opcją a zarazem atrakcją jest możliwość wynajęcia grilla, który znajduje się na terenie naszego podwórka, natomiast podczas przerw dzieci mogą korzystać z automatów do gier: Cymbergaj, Boxer, Łapa Szczęścia.
              </p>
              
              <p>
                LaserCity to nie tylko miejsce dla dzieci i młodzieży, ale także doskonały wybór dla dorosłych szukających nietypowej rozrywki. W naszych centrum rozrywki dorośli mogą poczuć się jak dzieci, bawiąc się w emocjonujące pojedynki laserowe czy też paintballowe z przyjaciółmi lub rodziną.
              </p>
              
              <p>
                Nasz personel zadba o to, aby atmosfera była wyjątkowa, a wykwintne przekąski i napoje zadowolą nawet najbardziej wymagające podniebienia. To doskonała okazja, aby spędzić czas w towarzystwie bliskich osób, cieszyć się chwilą i tworzyć niezapomniane wspomnienia.
              </p>
            </div>

            <div className="flex flex-wrap gap-4 mt-10">
              <Button 
                asChild 
                size="lg" 
                className="bg-primary hover:bg-primary/90 text-primary-foreground group"
              >
                <Link href="/cennik">
                  SCENARIUSZE NA URODZINY
                  <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
              <Button 
                asChild 
                size="lg" 
                className="bg-secondary hover:bg-secondary/90 text-secondary-foreground group"
              >
                <Link href="/#atrakcje">
                  DOSTĘPNE ATRAKCJE
                  <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
              <Button 
                asChild 
                size="lg" 
                variant="outline"
                className="border-border hover:bg-card bg-transparent"
              >
                <Link href="/kontakt">
                  KONTAKT
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
          </motion.div>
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
              Zarezerwuj urodziny już dziś!
            </h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Skontaktuj się z nami, aby zarezerwować termin lub dowiedzieć się więcej o ofercie.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button 
                asChild 
                size="lg" 
                className="bg-primary hover:bg-primary/90 text-primary-foreground group px-8"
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
                className="border-border hover:bg-muted px-8 bg-transparent"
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
