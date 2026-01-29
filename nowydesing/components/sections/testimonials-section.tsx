"use client"

import { motion } from "framer-motion"
import { Quote, Star } from "lucide-react"

const testimonials = [
  {
    quote: "Świetne miejsce do organizacji urodzin dziecka. Bardzo miła obsługa, czas świetnie zorganizowany, wszystko na wysokim poziomie. Naprawdę polecam każdemu, kto nie wie gdzie dziecku (i nie tylko) zorganizować świetną imprezę.",
    author: "Marek",
    rating: 5
  },
  {
    quote: "Syn był na urodzinach w tym miejscu, bardzo mu się podobało wyszedł szczęśliwy i pozytywnie zmęczony. Polecam.",
    author: "Beata",
    rating: 5
  },
  {
    quote: "Najlepszy wieczór kawalerski w Lublinie. Indywidualne podejście do tematu, super zabawa i ekstra obsługa. Doskonały starter przed uderzeniem w miasto. Tak trzymać, na wiosnę wpadamy na tradycyjny paintball. Dziękujemy za pomoc.",
    author: "Adam",
    rating: 5
  },
  {
    quote: "Fajna miejscówka, gdzie możesz poczuć się jak Rambo :-)",
    author: "Dawid",
    rating: 5
  },
  {
    quote: "Miejsce odpowiednie na wyjście młodzieży w ramach zajęć integracyjnych. Obsługa miła, udzielająca rzetelnych informacji. Widać że mają wprawę w „panowaniu\" nad grupami młodych, rozbrykanych ludzi. Jest sala do której można sobie zamówić pizzę po grze.",
    author: "Iwona",
    rating: 5
  },
  {
    quote: "Świetne miejsce na kawalerski. Obsługa przemiła. Tor do laser tagu ciekawy. Polecam :)",
    author: "Rafał",
    rating: 5
  },
  {
    quote: "Super atrakcja dla starszych dzieci, emocje, integracja, masa wrażeń. Do tego trochę rywalizacji – zabawa gwarantowana.",
    author: "Sylwia",
    rating: 5
  },
  {
    quote: "Miałem przyjemność być już kilka razy w tym lokalu. Było to wyjście ze znajomymi oraz uczestniczyłem w imprezie zorganizowanej w tym lokalu. Jestem pod ogromnym wrażeniem tego miejsca. Atrakcje idealne zarówno dla dzieci jak i dla dorosłych, wystrój bardzo ładny, bardzo profesjonalna obsługa, która udzieliła przed wszystkich informacji i odpowiedziała na moje pytania – wszystko na najwyższym poziomie. Dobra zabawa gwarantowana! Polecam każdemu przyjść i spróbować!",
    author: "Bartłomiej",
    rating: 5
  },
  {
    quote: "Bardzo miła atmosfera i świetna obsługa. Organizacja urodzin na najwyższym poziomie. Dzieci uradowane, a to najważniejsze. Na pewno jeszcze nie raz tam wrócimy!",
    author: "Adrian",
    rating: 5
  },
  {
    quote: "Fantastyczna zabawa! Polecam serdecznie! Miejsce zarówno dla dorosłych jak i dla dzieci, pracownicy dokładnie wytłumaczą zasady osobom które są pierwszy raz. Na miejscu jest miejsce żeby się przebrać i dostęp do toalety!",
    author: "Gość",
    rating: 5
  }
]

export function TestimonialsSection() {
  return (
    <section className="py-24 bg-muted/20 overflow-hidden">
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
            Opinie
          </span>
          <h2 
            className="text-4xl md:text-5xl font-bold mb-6 text-foreground"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            Co mówią nasi klienci
          </h2>
        </motion.div>
      </div>

      {/* Scrolling Testimonials */}
      <div className="relative">
        <div className="flex gap-6 animate-scroll">
          {[...testimonials, ...testimonials].map((testimonial, index) => (
            <div
              key={index}
              className="flex-shrink-0 w-[350px] md:w-[400px] p-6 rounded-xl bg-card border border-border"
            >
              <Quote className="h-8 w-8 text-primary/30 mb-4" />
              <p className="text-muted-foreground text-sm leading-relaxed mb-4 line-clamp-4">
                {testimonial.quote}
              </p>
              <div className="flex items-center justify-between">
                <span className="font-semibold text-foreground">{testimonial.author}</span>
                <div className="flex items-center gap-1">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .animate-scroll {
          animation: scroll 40s linear infinite;
        }
        .animate-scroll:hover {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  )
}
