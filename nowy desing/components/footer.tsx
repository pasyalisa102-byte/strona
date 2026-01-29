import Link from "next/link"
import { Phone, Mail, MapPin, Clock, Facebook, Instagram, Youtube } from "lucide-react"

const attractions = [
  { name: "Laser Tag", href: "/laser-tag" },
  { name: "Laser Shot", href: "/laser-shot" },
  { name: "Laser Maze", href: "/laser-maze" },
  { name: "Nuclear Box", href: "/nuclear-box" },
  { name: "Saper Box", href: "/saper-box" },
  { name: "Strefa VR", href: "/strefa-vr" },
  { name: "Paintball", href: "/paintball" },
]

const events = [
  { name: "Urodziny", href: "/urodziny" },
  { name: "Imprezy firmowe", href: "/imprezy-firmowe" },
  { name: "Wycieczki szkolne", href: "/wycieczki-szkolne" },
  { name: "Wieczory kawalerskie i panieńskie", href: "/wieczor-panienski-i-kawalerski" },
]

export function Footer() {
  return (
    <footer className="bg-muted/30 border-t border-border">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* About */}
          <div className="space-y-6">
            <Link href="/" className="flex items-center gap-2">
              <div className="relative">
                <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                  <span className="text-primary-foreground font-bold text-lg" style={{ fontFamily: 'var(--font-heading)' }}>LC</span>
                </div>
                <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-secondary rounded-full" />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-bold text-foreground" style={{ fontFamily: 'var(--font-heading)' }}>LaserCity</span>
                <span className="text-xs text-muted-foreground -mt-1">LUBLIN</span>
              </div>
            </Link>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Laserowe Centrum Rozrywki w Lublinie. Oferujemy 6 różnorodnych atrakcji dla dzieci, młodzieży i dorosłych. Idealne miejsce na aktywną zabawę i integrację.
            </p>
            <div className="flex items-center gap-4">
              <a 
                href="https://facebook.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-card border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a 
                href="https://instagram.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-card border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a 
                href="https://youtube.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-card border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors"
                aria-label="YouTube"
              >
                <Youtube className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Attractions */}
          <div>
            <h3 className="text-lg font-semibold mb-6 text-foreground" style={{ fontFamily: 'var(--font-heading)' }}>Atrakcje</h3>
            <ul className="space-y-3">
              {attractions.map((item) => (
                <li key={item.name}>
                  <Link 
                    href={item.href}
                    className="text-muted-foreground hover:text-primary transition-colors text-sm"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Events */}
          <div>
            <h3 className="text-lg font-semibold mb-6 text-foreground" style={{ fontFamily: 'var(--font-heading)' }}>Imprezy</h3>
            <ul className="space-y-3">
              {events.map((item) => (
                <li key={item.name}>
                  <Link 
                    href={item.href}
                    className="text-muted-foreground hover:text-primary transition-colors text-sm"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/cennik" className="text-muted-foreground hover:text-primary transition-colors text-sm">
                  Cennik
                </Link>
              </li>
              <li>
                <Link href="/faq" className="text-muted-foreground hover:text-primary transition-colors text-sm">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold mb-6 text-foreground" style={{ fontFamily: 'var(--font-heading)' }}>Kontakt</h3>
            <ul className="space-y-4">
              <li>
                <a href="https://maps.google.com" target="_blank" rel="noopener noreferrer" className="flex items-start gap-3 text-muted-foreground hover:text-primary transition-colors group">
                  <MapPin className="h-5 w-5 mt-0.5 flex-shrink-0 group-hover:text-primary" />
                  <span className="text-sm">ul. Bursaki 6D<br />20-150 Lublin</span>
                </a>
              </li>
              <li>
                <a href="tel:+48530535581" className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors">
                  <Phone className="h-5 w-5 flex-shrink-0" />
                  <span className="text-sm">+48 530 535 581</span>
                </a>
              </li>
              <li>
                <a href="mailto:biuro@lasercity.pl" className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors">
                  <Mail className="h-5 w-5 flex-shrink-0" />
                  <span className="text-sm">biuro@lasercity.pl</span>
                </a>
              </li>
              <li className="flex items-start gap-3 text-muted-foreground">
                <Clock className="h-5 w-5 mt-0.5 flex-shrink-0" />
                <div className="text-sm">
                  <p>Pon.-Czw. 8:00-20:00</p>
                  <p>Piątek 8:00-21:00</p>
                  <p>Sobota 9:00-22:00</p>
                  <p>Niedziela 10:00-20:00</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bank Account */}
        <div className="mt-12 pt-8 border-t border-border">
          <div className="bg-card/50 rounded-lg p-6 border border-border">
            <h4 className="font-semibold text-foreground mb-2" style={{ fontFamily: 'var(--font-heading)' }}>Numer konta do wpłaty zadatku</h4>
            <p className="text-muted-foreground text-sm">
              <span className="font-mono text-foreground">37 1870 1045 2078 1080 9545 0001</span>
              <br />
              Nest Bank – LaserCity Sp. z o.o.
              <br />
              <span className="text-xs">Tytuł przelewu: imię i nazwisko osoby, na którą zapisana jest rezerwacja, datę imprezy oraz dopisek Lublin!</span>
            </p>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-muted-foreground text-sm">
            © {new Date().getFullYear()} LaserCity Lublin. Wszelkie prawa zastrzeżone.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 text-sm">
            <Link href="/regulamin" className="text-muted-foreground hover:text-primary transition-colors">
              Regulamin LaserCity
            </Link>
            <Link href="/regulamin-paintball" className="text-muted-foreground hover:text-primary transition-colors">
              Regulamin Paintball
            </Link>
            <Link href="/polityka-prywatnosci" className="text-muted-foreground hover:text-primary transition-colors">
              Polityka Prywatności
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
