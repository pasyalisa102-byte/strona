"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import { ArrowRight, ArrowLeft, Phone, Mail } from "lucide-react"

export default function WieczorowePage() {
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
              Wieczór panieński i kawalerski
            </h1>
            
            <h3 
              className="text-2xl md:text-3xl font-bold mb-8 text-primary"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              Ostatni wieczór wolności musi być niezapomniany!
            </h3>

            <div className="space-y-6 text-muted-foreground leading-relaxed max-w-4xl">
              <p>
                Masz już dość przygotowań do ślubu i braku czasu na organizację ciekawego wieczoru kawalerskiego lub wieczoru panieńskiego? Męczą Cię ciągłe wydzwanianie znajomych w sprawie planu na ostatnią szaloną noc przed ślubem? Zastanawiasz się jak niezapominanie spędzić ten „ostatni wieczór wolności"? LaserCity jest gwarancją na wiele niezapomnianych chwil. Tutaj przeniesiesz się w świat wirtualnej gry, która rozegra się na żywo. Nie czekaj na ostatnią chwilę, tylko wybierz sprawdzoną i nieszablonową możliwość spędzaniu czasu z najbliższymi, na najbardziej wystrzałowym Centrum Rozrywki w Lublinie.
              </p>
              
              <p>
                W LaserCity oferujemy Państwu pełną organizację wieczoru kawalerskiego i wieczoru panieńskiego wraz z wynajęciem sali, cateringu, organizacją grilla i świetną zabawą, którą będziecie wspominać przez długi czas!
              </p>
              
              <p>
                Naszą fundamentalną rozrywką jest LaserTag – Laserowy Paintball. Przed rozgrywką uczestnicy przechodzą szkolenie z zakresu obsługi broni i zasad bezpieczeństwa. Jest to atrakcja, która sprawia uczestnikom zabawy najwięcej radości, ponieważ na Laserowym Paintballu uczestnicy mogą się wyszaleć i naładować pozytywną energią, którą wyrażają szerokimi uśmiechami i podekscytowaniem po zakończeniu rozgrywki, gdy nadchodzi czas na sprawdzenie wyników. Wyposażeni w broń laserową wcielicie się w swojego bohatera gier komputerowych! Jest to alternatywa dla normalnego paintballu tyle, że bez siniaków i zabrudzeń po farbie.
              </p>
              
              <p>
                Dla żądnych emocji, które sięgają zenitu oferujemy Paintball Tradycyjny. Arena do gry znajduje się na otwartej przestrzeni obok naszego lokalu. Teren jest zabezpieczony profesjonalnym ogrodzeniem – specjalne siatki. Zawodnicy do gry otrzymują broń – tzw. marker, mundury, kaski, rękawice oraz opaski, czyli standardowy ekwipunek paintballowego gracza. Uczestnicy rozgrywek mogą chować się we wrakach samochodów, za ściankami, garażami, oponami, a także wejść na ambony obserwacyjne. Dla „pokonanych" uczestników i obserwatorów paintballowych zmagań przygotowany jest taras widokowy, z którego można śledzić dalszy przebieg gry. Jest to wspaniała atrakcja zarówno dla wieczoru kawalerskiego, jak i wieczoru panieńskiego. Ta atrakcja nie zostanie zapomniana przez uczestników przez długi czas.
              </p>

              <h4 className="text-xl font-bold text-foreground mt-8" style={{ fontFamily: 'var(--font-heading)' }}>
                Dodatkowymi atrakcjami, jakie można zarezerwować podczas wieczorów panieńskich i kawalerskich w LaserCity są Laser Maze, Laser Shot, Magic Boxes oraz VR.
              </h4>
              
              <p>
                <strong className="text-foreground">Laser Maze –</strong> Laserowy Labirynt. To interaktywna gra składająca się z zestawu laserów ustawionych w formie przeszkód. Zadaniem gracza jest pokonanie wiązek laserowych i dotarcie na przeciwległy koniec pomieszczenia oraz powrót bez dotknięcia wiązki światła. Gra dostarcza wspaniałych emocji, a uczestnik może poczuć się jak bohater filmu Osaczeni czy Mission Impossible.
              </p>
              
              <p>
                <strong className="text-foreground">Laser Shot –</strong> Celem gry w laserowej strzelnicy jest zestrzelenie jak największej ilości punktów które zapalają się losowo w trakcie gry. Punkty zapalają się w kolorze czerwonym lub zielonym. Za trafienia w cel który zapalił się w tym samym kolorze co kolor gracza przyznawane są punkty dodatnie, ustrzelenie celu przeciwnika skutkuje ujemnymi punktami. W trakcie gry oraz po jej zakończeniu wyniki są wyświetlane na monitorze.
              </p>
              
              <p>
                <strong className="text-foreground">Strefa VR –</strong> Wirtualna Rzeczywistość. Uczestnik otrzymuje gogle VR, które wyświetlają obraz w 3D i 360 stopniach, a po ich założeniu nie są widoczne żadne elementy świata rzeczywistego. Do gogli dołączone są również słuchawki, emitujące dźwięki gry oraz kontrolery, które przenoszą wykonywane ruchy do komputerowego świata. Zatem mając gogle na oczach, odizolowany od obrazów i dźwięków z otoczenia, uczestnik całkowicie przenosi się do wygenerowanej komputerowo rzeczywistości. W strefie, gdzie odbywa się VR, zawieszony jest telewizor, które wyświetla to, co widzi w danej chwili gracz, więc inni uczestnicy mogą obserwować jego zmagania i mu kibicować.
              </p>
              
              <p>
                <strong className="text-foreground">Magic Boxes (Saper Box lub Nuclear Box) –</strong> To urządzenie rozrywkowe w formie walizki, którą należy rozbroić w wyznaczonym czasie. Aby rozbroić walizkę należy wykonać zadania umysłowe. W tej atrakcji ważna jest współpraca całej grupy.
              </p>
              
              <p>
                Miłym urozmaiceniem aktywnego szaleństwa jest możliwość wynajęcia grilla, który znajduje się na terenie naszego podwórka. Duża altana grillowa pomieści ponad 20 osób! Istnieje również możliwość wynajęcia sali ze stolikami i krzesłami, gdzie uczniowie mogą spędzić czas, odpocząć lub zjeść pizzę. Podczas przerw można korzystać z automatów do gier: Cymbergaj, Boxer, Łapa Szczęścia.
              </p>
              
              <p>
                A może by tak połączyć oba wieczory – panieński i kawalerski i sprawić, aby zmierzyły się ze sobą drużyny, których liderami będą pan młody i pani młoda? Wspólna rywalizacja damsko-męska, w której może być tylko jeden zwycięzca. W tym miejscu okazuje się, jak przyszli małżonkowie potrafią ze sobą nie tylko walczyć, ale też jak wzajemnie potrafią współpracować. Niech LaserCity w Lublinie rozpocznie dobrą zabawę, która swój koniec będzie miała następnego dnia albo tygodnia!
              </p>
            </div>

            <div className="flex flex-wrap gap-4 mt-10">
              <Button 
                asChild 
                size="lg" 
                className="bg-primary hover:bg-primary/90 text-primary-foreground group"
              >
                <Link href="/cennik">
                  CENNIK DLA KLIENTÓW INDYWIDUALNYCH
                  <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
              <Button 
                asChild 
                size="lg" 
                className="bg-secondary hover:bg-secondary/90 text-secondary-foreground group"
              >
                <Link href="/urodziny">
                  GOTOWE SCENARIUSZE DLA IMPREZ ZORGANIZOWANYCH
                  <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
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
              Zarezerwuj wieczór już dziś!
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
