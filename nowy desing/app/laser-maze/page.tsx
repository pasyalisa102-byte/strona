import { AttractionPageTemplate } from "@/components/attraction-page-template"
import { Grid3X3, Timer, Zap, Trophy, Activity, Shield } from "lucide-react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Laser Maze - Laserowy Labirynt | LaserCity Lublin",
  description: "Laser Maze w LaserCity Lublin - laserowy labirynt jak z filmów szpiegowskich. Przebiegnij przez wiązki laserowe bez dotykania ich!",
}

export default function LaserMazePage() {
  return (
    <AttractionPageTemplate
      name="Laser Maze"
      subtitle="Laserowy Labirynt"
      description={[
        "Laser Maze to atrakcja prosto z filmów szpiegowskich! Twoim zadaniem jest przebiegnięcie przez labirynt laserowych wiązek w jak najkrótszym czasie, nie dotykając żadnej z nich.",
        "Każde dotknięcie wiązki jest rejestrowane przez system, a Twoim celem jest ukończenie trasy z jak najmniejszą liczbą błędów i w jak najkrótszym czasie.",
        "To doskonała atrakcja sprawdzająca zwinność, refleks i koordynację ruchową. Idealna dla osób w każdym wieku!"
      ]}
      features={[
        {
          icon: <Grid3X3 className="h-6 w-6 text-primary" />,
          title: "Sieć laserów",
          description: "Dynamicznie zmieniająca się sieć wiązek laserowych różnej wysokości."
        },
        {
          icon: <Timer className="h-6 w-6 text-primary" />,
          title: "Pomiar czasu",
          description: "Precyzyjny pomiar czasu przejścia trasy z dokładnością do setnych sekundy."
        },
        {
          icon: <Zap className="h-6 w-6 text-primary" />,
          title: "Wykrywanie dotknięć",
          description: "System natychmiast wykrywa każde dotknięcie wiązki laserowej."
        },
        {
          icon: <Trophy className="h-6 w-6 text-primary" />,
          title: "Ranking najlepszych",
          description: "Sprawdź, czy uda Ci się pobić rekord i trafić na listę najlepszych."
        },
        {
          icon: <Activity className="h-6 w-6 text-primary" />,
          title: "Sprawność fizyczna",
          description: "Doskonały trening zwinności, refleksu i koordynacji ruchowej."
        },
        {
          icon: <Shield className="h-6 w-6 text-primary" />,
          title: "Pełne bezpieczeństwo",
          description: "Całkowicie bezpieczna zabawa dla wszystkich grup wiekowych."
        }
      ]}
      highlights={[
        "Poczuj się jak agent specjalny z filmu!",
        "Różne poziomy trudności",
        "Świetny trening zwinności i refleksu",
        "Rywalizacja o najlepszy czas",
        "Idealne dla dzieci i dorosłych",
        "Możliwość wielokrotnych prób"
      ]}
      duration="5-10 min"
      players="1 osoba"
      age="Od 5 lat"
      price="od 15 zł/os"
      color="primary"
    />
  )
}
