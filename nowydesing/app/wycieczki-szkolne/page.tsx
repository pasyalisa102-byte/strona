"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import { ArrowRight, ArrowLeft, Phone, Mail } from "lucide-react"

export default function WycieczkiSzkolnePage() {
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
              Wycieczki szkolne
            </h1>
            
            <h2 
              className="text-3xl md:text-4xl font-bold mb-8 text-secondary"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              Niezapomniane przygody na wycieczkach szkolnych!
            </h2>

            <div className="space-y-6 text-muted-foreground leading-relaxed max-w-4xl">
              <p className="text-lg text-foreground">
                LaserCity to nie tylko centrum rozrywki, ale także idealne miejsce na organizację wycieczek szkolnych w Lublinie. Już samo wejście do naszego futurystycznego świata, pełnego efektów świetlnych i dźwięków laserów, sprawia, że uczniowie czują się jak bohaterowie własnej kosmicznej przygody.
              </p>
              
              <p>
                Podczas wizyty w LaserCity uczniowie mają okazję rozwijać umiejętności współpracy, strategii i logicznego myślenia. Laser Tag, czyli laserowy paintball, angażuje zarówno ciało, jak i umysł. Uczestnicy planują ruchy, współpracują w drużynach i jednocześnie świetnie się bawią. To nie tylko emocjonująca gra, ale także praktyczna lekcja komunikacji i pracy zespołowej.
              </p>
              
              <p>
                Organizując wycieczkę szkolną w LaserCity, nauczyciele zyskują pewność, że czas spędzony przez uczniów będzie wartościowy i bezpieczny. Każda rozgrywka prowadzona jest na specjalnie przygotowanej arenie, a przed wejściem uczestnicy przechodzą krótkie szkolenie z zasad gry i bezpieczeństwa.
              </p>

              <h3 className="text-2xl font-bold text-foreground mt-8" style={{ fontFamily: 'var(--font-heading)' }}>
                Laser Tag – Laserowy Paintball w LaserCity
              </h3>
              
              <p>
                Naszą główną atrakcją jest Laser Tag, czyli laserowy paintball. To forma zabawy, która cieszy się największą popularnością wśród grup szkolnych i młodzieżowych. Przed każdą rozgrywką uczestnicy przechodzą krótkie szkolenie z obsługi kamizelek i zasad bezpieczeństwa, aby gra była całkowicie bezpieczna i komfortowa.
              </p>
              
              <p>
                Laserowy paintball to doskonały sposób na rozładowanie energii i integrację klasy. Uczestnicy mogą wyszaleć się na arenie, poczuć ducha rywalizacji i po zakończonej rozgrywce sprawdzić swoje wyniki, co wywołuje mnóstwo emocji i szerokie uśmiechy.
              </p>

              <h3 className="text-2xl font-bold text-foreground mt-8" style={{ fontFamily: 'var(--font-heading)' }}>
                Paintball Tradycyjny dla starszych uczniów
              </h3>
              
              <p>
                Dla uczniów od 10. roku życia oraz dorosłych oferujemy również Paintball Tradycyjny. Arena do gry znajduje się na otwartej przestrzeni tuż obok naszego lokalu i jest w pełni zabezpieczona ogrodzeniem.
              </p>
              
              <p>
                Każdy gracz otrzymuje profesjonalny ekwipunek paintballowy: marker (broń), mundur, kask, rękawice oraz opaski. Pole do gry pełne jest przeszkód – wraki samochodów, ścianki, garaże, opony czy ambony obserwacyjne – które pozwalają na dynamiczną i strategiczną rozgrywkę.
              </p>
              
              <p>
                Dla „pokonanych" zawodników i obserwatorów przygotowaliśmy taras widokowy, z którego można śledzić dalszy przebieg gry i kibicować swojej drużynie.
              </p>

              <h4 className="text-xl font-bold text-foreground mt-8" style={{ fontFamily: 'var(--font-heading)' }}>
                Dodatkowymi atrakcjami, jakie można zarezerwować podczas wizyty klasowej w LaserCity są:
              </h4>
              
              <p>
                <strong className="text-foreground">Laser Maze</strong> – Laserowy Labirynt. To interaktywna gra składająca się z zestawu laserów ustawionych w formie przeszkód. Zadaniem gracza jest pokonanie wiązek laserowych i dotarcie na przeciwległy koniec pomieszczenia oraz powrót bez dotknięcia wiązki światła. Gra dostarcza wspaniałych emocji, a uczestnik może poczuć się jak bohater filmu Osaczeni czy Mission Impossible.
              </p>
              
              <p>
                <strong className="text-foreground">Laser Shot</strong> – Celem gry w laserowej strzelnicy jest zestrzelenie jak największej ilości punktów które zapalają się losowo w trakcie gry. Punkty zapalają się w kolorze czerwonym lub zielonym. Za trafienia w cel który zapalił się w tym samym kolorze co kolor gracza przyznawane są punkty dodatnie, ustrzelenie celu przeciwnika skutkuje ujemnymi punktami. W trakcie gry oraz po jej zakończeniu wyniki są wyświetlane na monitorze.
              </p>
              
              <p>
                <strong className="text-foreground">Strefa VR</strong> – Wirtualna Rzeczywistość. Uczestnik otrzymuje gogle VR, które wyświetlają obraz w 3D i 360 stopniach, a po ich założeniu nie są widoczne żadne elementy świata rzeczywistego. Do gogli dołączone są również słuchawki, emitujące dźwięki gry oraz kontrolery, które przenoszą wykonywane ruchy do komputerowego świata. Zatem mając gogle na oczach, odizolowany od obrazów i dźwięków z otoczenia, uczestnik całkowicie przenosi się do wygenerowanej komputerowo rzeczywistości. W strefie, gdzie odbywa się VR, zawieszony jest telewizor, które wyświetla to, co widzi w danej chwili gracz, więc inni uczestnicy mogą obserwować jego zmagania i mu kibicować.
              </p>
              
              <p>
                <strong className="text-foreground">Magic Boxes (Saper Box lub Nuclear Box)</strong> – To urządzenie rozrywkowe w formie walizki, którą należy rozbroić w wyznaczonym czasie. Aby rozbroić walizkę należy wykonać zadania umysłowe. W tej atrakcji ważna jest współpraca całej grupy.
              </p>
              
              <p>
                Miłym urozmaiceniem aktywnego szaleństwa jest możliwość wynajęcia grilla, który znajduje się na terenie naszego podwórka. Duża altana grillowa pomieści ponad 20 osób! Istnieje również możliwość wynajęcia sali ze stolikami i krzesłami, gdzie uczniowie mogą spędzić czas, odpocząć lub zjeść pizzę. Podczas przerw można korzystać z automatów do gier: Cymbergaj, Boxer, Łapa Szczęścia.
              </p>
              
              <p>
                LaserCity to zabawa i zdrowo spożytkowana energia dla uczniów! To nie jest zwykłe bieganie, ale także nauka myślenia i taktyki. Najważniejszy cel, jaki sobie stawiamy to budowanie w klasach poczucia wspólnoty i wzajemnej współpracy. Chcemy nauczyć zdrowej rywalizacji i pokazania, że nie zawsze się wygrywa. Wycieczka klasowa to przygoda, która zostanie zapamiętana przez wszystkich pozytywnie i pozostanie na długo w pamięci.
              </p>
              
              <div className="bg-card border border-border rounded-lg p-6 mt-8">
                <p className="text-foreground font-semibold">
                  Wycieczki szkolne i grupy zorganizowane powyżej 20 osób wycena indywidualna – telefonicznie lub mailowo
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-4 mt-10">
              <Button 
                asChild 
                size="lg" 
                className="bg-secondary hover:bg-secondary/90 text-secondary-foreground group"
              >
                <Link href="/kontakt">
                  Kontakt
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
              Zarezerwuj wycieczkę szkolną!
            </h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Skontaktuj się z nami, aby zarezerwować termin lub uzyskać indywidualną wycenę.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button 
                asChild 
                size="lg" 
                className="bg-secondary hover:bg-secondary/90 text-secondary-foreground group px-8"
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
