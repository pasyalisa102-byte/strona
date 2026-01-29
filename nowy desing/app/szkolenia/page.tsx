import { EventPageTemplate } from "@/components/event-page-template"
import { BookOpen, Users, Presentation, Coffee, Wifi, Clock } from "lucide-react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Organizacja szkoleń | LaserCity Lublin",
  description: "Przestrzeń na szkolenia i warsztaty firmowe w LaserCity Lublin. Łącz naukę z aktywną integracją zespołu.",
}

export default function SzkoleniaPage() {
  return (
    <EventPageTemplate
      name="Organizacja szkoleń"
      subtitle="Profesjonalna przestrzeń na szkolenia firmowe"
      description={[
        "LaserCity Lublin oferuje przestrzeń na szkolenia i warsztaty firmowe. Połącz merytoryczną część szkoleniową z aktywną integracją zespołu!",
        "Dysponujemy salą konferencyjną wyposażoną w niezbędny sprzęt multimedialny. Po części szkoleniowej uczestnicy mogą rozładować napięcie przy naszych atrakcjach.",
        "To idealne rozwiązanie dla firm, które chcą połączyć naukę z budowaniem relacji w zespole."
      ]}
      includes={[
        "Sala konferencyjna z projektorem i ekranem",
        "Dostęp do Wi-Fi",
        "Flipchart i markery",
        "Przerwy kawowe (opcjonalnie)",
        "Lunch lub catering (opcjonalnie)",
        "Atrakcje integracyjne po części szkoleniowej",
        "Parking dla uczestników",
        "Faktura VAT"
      ]}
      whyUs={[
        {
          icon: <BookOpen className="h-6 w-6 text-secondary" />,
          title: "Nauka + Zabawa",
          description: "Unikalne połączenie szkolenia z aktywną integracją."
        },
        {
          icon: <Presentation className="h-6 w-6 text-secondary" />,
          title: "Wyposażona sala",
          description: "Wszystko, czego potrzebujesz do przeprowadzenia szkolenia."
        },
        {
          icon: <Users className="h-6 w-6 text-secondary" />,
          title: "Team building",
          description: "Po szkoleniu – wspólna zabawa budująca relacje."
        },
        {
          icon: <Coffee className="h-6 w-6 text-secondary" />,
          title: "Catering",
          description: "Możliwość zamówienia przerw kawowych i lunchu."
        },
        {
          icon: <Wifi className="h-6 w-6 text-secondary" />,
          title: "Infrastruktura",
          description: "Szybki internet, nagłośnienie, projektor HD."
        },
        {
          icon: <Clock className="h-6 w-6 text-secondary" />,
          title: "Elastyczność",
          description: "Dostosowujemy harmonogram do potrzeb Twojej firmy."
        }
      ]}
      attractions={[
        "Laser Tag – Paintball Laserowy (po szkoleniu)",
        "Nuclear Box / Saper Box – ćwiczenia zespołowe",
        "Strefa VR – jako nagroda lub przerwa",
        "Grill w altanie – na zakończenie dnia"
      ]}
    />
  )
}
