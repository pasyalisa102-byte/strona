"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import { ArrowRight, Phone, Gift, Info, AlertCircle } from "lucide-react"

export default function CennikPage() {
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
              Cennik
            </span>
            <h1 
              className="text-5xl md:text-6xl font-bold mb-6 text-foreground"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              Cennik
            </h1>
            <div className="bg-card border border-border rounded-lg p-4 max-w-2xl mx-auto">
              <p className="text-muted-foreground flex items-center justify-center gap-2">
                <AlertCircle className="h-5 w-5 text-primary" />
                <strong>Wycieczki i grupy zorganizowane powyżej 20 osób wycena indywidualna – telefonicznie lub mailowo</strong>
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Laser Tag */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="max-w-4xl mx-auto"
          >
            <Link href="/laser-tag" className="group">
              <h2 
                className="text-3xl md:text-4xl font-bold mb-2 text-primary group-hover:text-primary/80 transition-colors"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                LASER TAG
              </h2>
            </Link>
            <p className="text-muted-foreground mb-6">30 minut (10 minut szkolenia i 20 minut gry)</p>
            
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-3 px-4 text-muted-foreground font-medium"></th>
                    <th className="text-center py-3 px-4 text-foreground font-bold">1 GRA</th>
                    <th className="text-center py-3 px-4 text-foreground font-bold">2 GRY</th>
                    <th className="text-center py-3 px-4 text-foreground font-bold">3 GRY</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-border">
                    <td className="py-4 px-4 font-semibold text-foreground">pn. – czw.</td>
                    <td className="text-center py-4 px-4 text-primary font-bold">32 zł/os.</td>
                    <td className="text-center py-4 px-4 text-primary font-bold">55 zł/os.</td>
                    <td className="text-center py-4 px-4 text-primary font-bold">78 zł/os.</td>
                  </tr>
                  <tr className="border-b border-border">
                    <td className="py-4 px-4 font-semibold text-foreground">pt. – nd.</td>
                    <td className="text-center py-4 px-4 text-primary font-bold">35 zł/os.</td>
                    <td className="text-center py-4 px-4 text-primary font-bold">60 zł/os.</td>
                    <td className="text-center py-4 px-4 text-primary font-bold">87 zł/os.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Laser Shot */}
      <section className="py-16 bg-muted/20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="max-w-4xl mx-auto"
          >
            <Link href="/laser-shot" className="group">
              <h2 
                className="text-3xl md:text-4xl font-bold mb-2 text-secondary group-hover:text-secondary/80 transition-colors"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                LASER SHOT
              </h2>
            </Link>
            <p className="text-muted-foreground mb-6">5 minut gry</p>
            
            <div className="overflow-x-auto">
              <table className="w-full border-collapse max-w-md">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-center py-3 px-4 text-foreground font-bold">1 GRA</th>
                    <th className="text-center py-3 px-4 text-foreground font-bold">2 GRY</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-border">
                    <td className="text-center py-4 px-4 text-secondary font-bold">12 zł/os.</td>
                    <td className="text-center py-4 px-4 text-secondary font-bold">20 zł/os.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Laser Maze */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="max-w-4xl mx-auto text-center"
          >
            <Link href="/laser-maze" className="group">
              <h2 
                className="text-3xl md:text-4xl font-bold mb-2 text-primary group-hover:text-primary/80 transition-colors"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                LASER MAZE
              </h2>
            </Link>
            <p className="text-muted-foreground mb-6">30 minut gry / do 5 osób</p>
            
            <div className="inline-block bg-card border border-border rounded-xl p-8">
              <span className="text-5xl font-bold text-primary">69 zł</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Magic Boxes */}
      <section className="py-16 bg-muted/20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="max-w-4xl mx-auto text-center"
          >
            <h2 
              className="text-3xl md:text-4xl font-bold mb-2 text-foreground"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              MAGIC BOXES
            </h2>
            <div className="flex items-center justify-center gap-4 mb-6">
              <Link href="/saper-box" className="text-secondary hover:text-secondary/80 font-semibold">
                SAPER BOX
              </Link>
              <span className="text-muted-foreground">lub</span>
              <Link href="/nuclear-box" className="text-secondary hover:text-secondary/80 font-semibold">
                NUCLEAR BOX
              </Link>
            </div>
            <p className="text-muted-foreground mb-6">czas trwania do 30 min. – max. 5 osób</p>
            
            <div className="inline-block bg-card border border-border rounded-xl p-8">
              <span className="text-5xl font-bold text-secondary">80 zł</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Paintball Tradycyjny */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="max-w-4xl mx-auto"
          >
            <Link href="/paintball" className="group">
              <h2 
                className="text-3xl md:text-4xl font-bold mb-2 text-primary group-hover:text-primary/80 transition-colors"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                PAINTBALL TRADYCYJNY
              </h2>
            </Link>
            <p className="text-muted-foreground mb-6">Do 2 godzin gry</p>
            
            <div className="overflow-x-auto mb-8">
              <table className="w-full border-collapse max-w-md">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-center py-3 px-4 text-foreground font-bold">SREBRO</th>
                    <th className="text-center py-3 px-4 text-foreground font-bold">ZŁOTO</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-border">
                    <td className="text-center py-4 px-4">
                      <div className="text-muted-foreground">200 kulek</div>
                      <div className="text-primary font-bold text-xl">80 zł/os.</div>
                    </td>
                    <td className="text-center py-4 px-4">
                      <div className="text-muted-foreground">500 kulek</div>
                      <div className="text-primary font-bold text-xl">110 zł/os.</div>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="bg-card border border-border rounded-lg p-4">
              <p className="text-sm text-muted-foreground mb-2"><strong>Dodatkowe kulki:</strong></p>
              <div className="flex flex-wrap gap-4">
                <span className="text-foreground">200 szt. <strong className="text-primary">35 zł</strong></span>
                <span className="text-foreground">500 szt. <strong className="text-primary">70 zł</strong></span>
                <span className="text-foreground">2000 szt. <strong className="text-primary">220 zł</strong></span>
              </div>
            </div>

            <p className="text-sm text-muted-foreground mt-4 flex items-center gap-2">
              <Info className="h-4 w-4" />
              Pełna rezerwacja następuje po wpłaceniu zadatku <strong>(kwota ustalana indywidualnie)</strong>, najpóźniej do <strong>5-ciu</strong> dni od rezerwacji wstępnej.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Strefa VR */}
      <section className="py-16 bg-muted/20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="max-w-4xl mx-auto text-center"
          >
            <Link href="/strefa-vr" className="group">
              <h2 
                className="text-3xl md:text-4xl font-bold mb-2 text-secondary group-hover:text-secondary/80 transition-colors"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                STREFA VR
              </h2>
            </Link>
            <p className="text-muted-foreground mb-2">wirtualna rzeczywistość</p>
            <p className="text-muted-foreground mb-6">20 min.</p>
            
            <div className="inline-block bg-card border border-border rounded-xl p-8">
              <span className="text-5xl font-bold text-secondary">29 zł</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Scenariusze */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 
              className="text-3xl md:text-4xl font-bold mb-6 text-foreground"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              Sprawdź gotowe scenariusze urodzin dla dzieci
            </h2>
            <Button 
              asChild 
              size="lg" 
              className="bg-primary hover:bg-primary/90 text-primary-foreground"
            >
              <Link href="/urodziny">
                SCENARIUSZE
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Voucher Section */}
      <section className="py-24 bg-muted/20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="max-w-4xl mx-auto"
          >
            <div className="flex items-center gap-4 mb-6">
              <Gift className="h-12 w-12 text-primary" />
              <h2 
                className="text-3xl md:text-4xl font-bold text-foreground"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                Voucher prezentowy do LaserCity
              </h2>
            </div>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                W naszej ofercie znajdą Państwo możliwość zakupienia VOUCHERA. Jest to świetny pomysł na prezent z okazji różnych wydarzeń, np. urodziny, imieniny, dzień dziecka, dzień chłopaka, dzień kobiet i wiele innych. Każda okazja jest dobra, by podarować moc atrakcji i emocji w małym blankieciku, gdyż voucher otrzymują Państwo w papierowej formie.
              </p>
              <p>
                Voucher, może być zasilony dowolną kwotą i wykorzystany na wszystkie nasze atrakcje. Voucher jest ważny przez 3 miesięcy od zakupu. Środki z vouchera nie muszą być zrealizowane za pierwszym razem. Mogą być wypłacone kilkukrotnie w terminie ważności vouchera. Voucher sprzedawany jest stacjonarnie w LaserCity.
              </p>
              <p>
                Jeśli chcesz dowiedzieć się więcej lub zakupić VOUCHER skontaktuj się z LaserCity lub odwiedź nasz lokal w Lublinie przy ulicy Bursaki 6d.
              </p>
            </div>
            <div className="mt-8">
              <Button asChild className="bg-primary hover:bg-primary/90 text-primary-foreground">
                <a href="tel:+48530535581">
                  <Phone className="mr-2 h-4 w-4" />
                  Zamów voucher: +48 530 535 581
                </a>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
