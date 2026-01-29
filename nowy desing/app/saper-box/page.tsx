import { AttractionPageTemplate } from "@/components/attraction-page-template"
import { Box, Bomb, Timer, Users, Brain, Shield } from "lucide-react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Saper Box - Magiczna Walizka | LaserCity Lublin",
  description: "Saper Box w LaserCity Lublin - rozbrój bombę zanim będzie za późno! Zagadkowa walizka wymagająca logicznego myślenia i współpracy.",
}

export default function SaperBoxPage() {
  return (
    <AttractionPageTemplate
      name="Saper Box"
      subtitle="Magiczna Walizka"
      description={[
        "Saper Box to wariant Magicznej Walizki z motywem rozbrajania bomby. Wciel się w rolę sapera i rozbrój ładunek zanim będzie za późno!",
        "Musisz rozwiązać serię logicznych zagadek, aby prawidłowo rozbroić urządzenie. Każdy błąd może kosztować cenny czas, a zegar nieubłaganie odlicza sekundy.",
        "To emocjonująca atrakcja wymagająca spokoju, logicznego myślenia i dobrej komunikacji w zespole."
      ]}
      features={[
        {
          icon: <Bomb className="h-6 w-6 text-primary" />,
          title: "Motyw sapera",
          description: "Realistyczny scenariusz rozbrajania bomby z efektami dźwiękowymi."
        },
        {
          icon: <Timer className="h-6 w-6 text-primary" />,
          title: "Odliczanie czasu",
          description: "Dramatyczny zegar odliczający czas do detonacji."
        },
        {
          icon: <Brain className="h-6 w-6 text-primary" />,
          title: "Zagadki logiczne",
          description: "Seria łamigłówek do rozwiązania w odpowiedniej kolejności."
        },
        {
          icon: <Users className="h-6 w-6 text-primary" />,
          title: "Współpraca",
          description: "Sukces wymaga dobrej komunikacji i podziału zadań w zespole."
        },
        {
          icon: <Box className="h-6 w-6 text-primary" />,
          title: "Realistyczny rekwizyt",
          description: "Profesjonalnie wykonana walizka z wieloma mechanizmami."
        },
        {
          icon: <Shield className="h-6 w-6 text-primary" />,
          title: "Bezpieczna zabawa",
          description: "Całkowicie bezpieczna atrakcja - emocje bez ryzyka!"
        }
      ]}
      highlights={[
        "Realistyczny scenariusz sapera",
        "Napięcie jak w filmie akcji",
        "Świetna zabawa dla grup",
        "Rozwija umiejętności pracy pod presją",
        "Idealna na team building",
        "Różne warianty trudności"
      ]}
      duration="30 min"
      players="2-6 osób"
      age="Od 10 lat"
      price="od 100 zł/grupa"
      color="primary"
    />
  )
}
