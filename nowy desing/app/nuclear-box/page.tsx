import { AttractionPageTemplate } from "@/components/attraction-page-template"
import { Box, Brain, Timer, Users, Puzzle, Zap } from "lucide-react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Nuclear Box - Magiczna Walizka | LaserCity Lublin",
  description: "Nuclear Box w LaserCity Lublin - zagadkowa walizka pełna logicznych łamigłówek. Rozwiąż wszystkie zagadki w określonym czasie!",
}

export default function NuclearBoxPage() {
  return (
    <AttractionPageTemplate
      name="Nuclear Box"
      subtitle="Magiczna Walizka"
      description={[
        "Nuclear Box to zagadkowa walizka pełna logicznych łamigłówek i zadań do rozwiązania. Twoim celem jest rozwiązanie wszystkich zagadek w określonym czasie!",
        "Ta atrakcja sprawdza umiejętności logicznego myślenia, współpracy zespołowej i działania pod presją czasu. Każda walizka zawiera unikalne zagadki wymagające kreatywnego podejścia.",
        "Nuclear Box to doskonała zabawa integracyjna dla grup przyjaciół, rodzin czy współpracowników."
      ]}
      features={[
        {
          icon: <Box className="h-6 w-6 text-secondary" />,
          title: "Tajemnicza walizka",
          description: "Walizka pełna zagadek, mechanizmów i ukrytych przejść do odkrycia."
        },
        {
          icon: <Brain className="h-6 w-6 text-secondary" />,
          title: "Logiczne łamigłówki",
          description: "Różnorodne zagadki wymagające logicznego myślenia i spostrzegawczości."
        },
        {
          icon: <Timer className="h-6 w-6 text-secondary" />,
          title: "Wyścig z czasem",
          description: "Ograniczony czas na rozwiązanie wszystkich zagadek dodaje adrenaliny."
        },
        {
          icon: <Users className="h-6 w-6 text-secondary" />,
          title: "Praca zespołowa",
          description: "Najlepsze efekty osiąga się współpracując w zespole."
        },
        {
          icon: <Puzzle className="h-6 w-6 text-secondary" />,
          title: "Unikalne zagadki",
          description: "Każda walizka oferuje niepowtarzalne wyzwania i niespodzianki."
        },
        {
          icon: <Zap className="h-6 w-6 text-secondary" />,
          title: "Emocjonująca rozgrywka",
          description: "Napięcie rośnie z każdą minutą zbliżającą się do końca czasu."
        }
      ]}
      highlights={[
        "Unikalne doświadczenie escape room w miniaturze",
        "Świetna zabawa integracyjna",
        "Rozwija logiczne myślenie i współpracę",
        "Odpowiednia dla grup różnej wielkości",
        "Idealna na imprezy firmowe i urodziny",
        "Różne poziomy trudności"
      ]}
      duration="30 min"
      players="2-6 osób"
      age="Od 10 lat"
      price="od 100 zł/grupa"
      color="secondary"
    />
  )
}
