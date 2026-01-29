import { AttractionPageTemplate } from "@/components/attraction-page-template"
import { Crosshair, Target, Gauge, Trophy, Zap, Users } from "lucide-react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Laser Shot - Laserowa Strzelnica | LaserCity Lublin",
  description: "Laser Shot w LaserCity Lublin - sprawdź swoją czujność i refleks na laserowej strzelnicy. Zestrzelaj punkty w kolorze swojej drużyny!",
}

export default function LaserShotPage() {
  return (
    <AttractionPageTemplate
      name="Laser Shot"
      subtitle="Laserowa Strzelnica"
      heroTitle="Sprawdź swoją czujność i refleks!"
      description={[
        "Ze zbiornika uwolnił się Slimer musicie go ustrzelić! W pomieszczeniu znajduje się wiele punktów, które pomogą w jego likwidacji.",
        "Celem gry jest zestrzelenie jak największej ilości punktów które zapalają się losowo w trakcie gry. Punkty zapalają się w kolorze czerwonym lub zielonym. Za trafienia w cel który zapalił się w tym samym kolorze co kolor gracza przyznawane są punkty dodatnie, ustrzelenie celu przeciwnika skutkuje ujemnymi punktami.",
        "W trakcie gry oraz po jej zakończeniu wyniki są wyświetlane na monitorze."
      ]}
      features={[
        {
          icon: <Crosshair className="h-6 w-6 text-secondary" />,
          title: "Precyzyjne trafienia",
          description: "Zaawansowany system rejestracji trafień wyświetlany na monitorze."
        },
        {
          icon: <Target className="h-6 w-6 text-secondary" />,
          title: "Losowe cele",
          description: "Punkty zapalają się losowo w kolorze czerwonym lub zielonym."
        },
        {
          icon: <Gauge className="h-6 w-6 text-secondary" />,
          title: "Rywalizacja",
          description: "Traf cele w swoim kolorze i unikaj celów przeciwnika."
        },
        {
          icon: <Trophy className="h-6 w-6 text-secondary" />,
          title: "Wyniki na żywo",
          description: "Wyniki wyświetlane w trakcie gry i po jej zakończeniu."
        },
        {
          icon: <Zap className="h-6 w-6 text-secondary" />,
          title: "Bezpieczna zabawa",
          description: "Laserowy sprzęt bez żadnego ryzyka kontuzji czy obrażeń."
        },
        {
          icon: <Users className="h-6 w-6 text-secondary" />,
          title: "Do 4 osób",
          description: "Pojedyncza gra dla 1-4 graczy jednocześnie."
        }
      ]}
      highlights={[
        "Gra trwa 5 minut",
        "Od 1 do 4 osób jednocześnie",
        "Punkty dodatnie za trafienie swojego koloru",
        "Punkty ujemne za trafienie koloru przeciwnika",
        "Wyniki na monitorze w czasie rzeczywistym",
        "Idealne dla dzieci i dorosłych"
      ]}
      duration="5 min"
      players="1-4 osoby"
      age="Od 6 lat"
      price="12 zł/os"
      color="secondary"
    />
  )
}
