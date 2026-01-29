import { AttractionPageTemplate } from "@/components/attraction-page-template"
import { Target, Shield, Users, TreePine, Trophy, Shirt } from "lucide-react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Paintball Tradycyjny | LaserCity Lublin",
  description: "Paintball tradycyjny w LaserCity Lublin - klasyczny paintball dla miłośników adrenaliny. Profesjonalny sprzęt i różnorodne scenariusze gier.",
}

export default function PaintballPage() {
  return (
    <AttractionPageTemplate
      name="Paintball"
      subtitle="Tradycyjny Paintball"
      description={[
        "Paintball tradycyjny to klasyczna gra zespołowa dla miłośników adrenaliny i intensywnej rywalizacji. Używamy profesjonalnego sprzętu i oferujemy różnorodne scenariusze gier.",
        "Gra odbywa się na specjalnie przygotowanym terenie z naturalnymi i sztucznymi przeszkodami. Każdy uczestnik otrzymuje kompletne wyposażenie ochronne i marker paintballowy.",
        "To idealna atrakcja na wieczory kawalerskie, imprezy firmowe i każdą okazję, gdzie liczy się adrenalina i rywalizacja!"
      ]}
      features={[
        {
          icon: Target,
          title: "Profesjonalne markery",
          description: "Wysokiej jakości markery paintballowe zapewniające precyzję i niezawodność."
        },
        {
          icon: Shield,
          title: "Pełne wyposażenie",
          description: "Maska ochronna, kombinezon, rękawice i kamizelka dla każdego gracza."
        },
        {
          icon: TreePine,
          title: "Różnorodny teren",
          description: "Naturalne i sztuczne przeszkody tworzące taktyczne pole bitwy."
        },
        {
          icon: Users,
          title: "Gry drużynowe",
          description: "Różne scenariusze: capture the flag, eliminacja, obrona punktu i więcej."
        },
        {
          icon: Trophy,
          title: "Rywalizacja",
          description: "Intensywna rywalizacja między drużynami z systemem punktacji."
        },
        {
          icon: Shirt,
          title: "Instruktorzy",
          description: "Doświadczeni instruktorzy prowadzą grę i dbają o bezpieczeństwo."
        }
      ]}
      highlights={[
        "Profesjonalny sprzęt paintballowy",
        "Kompletne wyposażenie ochronne w cenie",
        "Różnorodne scenariusze gier",
        "Idealne na wieczory kawalerskie",
        "Świetna zabawa integracyjna dla firm",
        "Doświadczona kadra instruktorów",
        "Kulki paintballowe wliczone w cenę"
      ]}
      duration="2-3 godziny"
      players="10-30 osób"
      age="Od 16 lat"
      price="od 99 zł/os"
      color="primary"
    />
  )
}
