import { AttractionPageTemplate } from "@/components/attraction-page-template"
import { Target, Users, Zap, Music, Trophy, Shield } from "lucide-react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Laser Tag - Paintball Laserowy | LaserCity Lublin",
  description: "Laser Tag w LaserCity Lublin - gra zespołowa na zaciemnionej arenie 400m². Bezpieczne karabiny laserowe, kamizelki z czujnikami, efekty świetlne i muzyka.",
}

export default function LaserTagPage() {
  return (
    <AttractionPageTemplate
      name="Laser Tag"
      subtitle="Paintball Laserowy"
      description={[
        "Laser Tag to gra zespołowa, w której uczestnicy dostają kamizelki z czujnikami i bezpieczne karabiny laserowe. Celem jest zdobywanie punktów poprzez trafianie przeciwników.",
        "Gra odbywa się na specjalnie przygotowanej, zaciemnionej arenie o powierzchni 400m² z przeszkodami, muzyką i efektami świetlnymi. Używany sprzęt emituje całkowicie bezpieczną dla dzieci i dorosłych wiązkę podczerwieni.",
        "Jedna rozgrywka trwa 20 minut intensywnej gry na arenie. Przed grą jest krótkie szkolenie, wyjaśnienie zasad gry, wybór drużyn oraz ubranie w kamizelki – ok. 10 minut."
      ]}
      features={[
        {
          icon: <Target className="h-6 w-6 text-primary" />,
          title: "Arena 400m²",
          description: "Specjalnie przygotowana, zaciemniona arena z przeszkodami i ukryciami taktycznymi."
        },
        {
          icon: <Users className="h-6 w-6 text-primary" />,
          title: "Do 24 graczy",
          description: "Jednocześnie może grać od 2 do 24 osób w różnych konfiguracjach drużyn."
        },
        {
          icon: <Zap className="h-6 w-6 text-primary" />,
          title: "Bezpieczna technologia",
          description: "Sprzęt emituje bezpieczną wiązkę podczerwieni, bez fizycznych trafień."
        },
        {
          icon: <Music className="h-6 w-6 text-primary" />,
          title: "Efekty specjalne",
          description: "Muzyka, efekty świetlne i dźwiękowe dla pełnego zanurzenia w grze."
        },
        {
          icon: <Trophy className="h-6 w-6 text-primary" />,
          title: "Statystyki po grze",
          description: "Szczegółowe statystyki: trafienia, celność, punkty i wyniki drużyn."
        },
        {
          icon: <Shield className="h-6 w-6 text-primary" />,
          title: "Nadzór instruktora",
          description: "Każdą grę nadzoruje doświadczony instruktor dbający o bezpieczeństwo."
        }
      ]}
      highlights={[
        "Pierwsza i największa arena Laser Tag na Lubelszczyźnie",
        "Profesjonalny sprzęt najwyższej jakości",
        "Różnorodne tryby gry: drużynowy, każdy na każdego, eliminacje",
        "Idealne na urodziny, imprezy firmowe i wycieczki szkolne",
        "Odpowiednie dla wszystkich grup wiekowych",
        "Krótkie szkolenie przed grą dla nowicjuszy",
        "Możliwość organizacji turniejów"
      ]}
      duration="20 min gry + 10 min przygotowania"
      players="2-24 osoby"
      age="Od 7 lat"
      price="od 35 zł/os"
      color="primary"
    />
  )
}
