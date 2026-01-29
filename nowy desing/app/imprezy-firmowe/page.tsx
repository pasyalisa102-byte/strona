import { EventPageTemplate } from "@/components/event-page-template"
import { Building2, Users, Trophy, Target, Handshake, Calendar } from "lucide-react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Imprezy firmowe i integracje | LaserCity Lublin",
  description: "Organizacja imprez firmowych, integracji i team buildingu w LaserCity Lublin. Wyjątkowe atrakcje dla zespołów i firm.",
}

export default function ImprezaFirmowaPage() {
  return (
    <EventPageTemplate
      name="Imprezy firmowe"
      subtitle="Integracja i team building"
      description={[
        "LaserCity Lublin to idealne miejsce na imprezy firmowe, integracje zespołów i eventy team buildingowe. Oferujemy wyjątkowe atrakcje, które zbliżą Twój zespół i dostarczą niezapomnianych wrażeń.",
        "Nasze gry zespołowe doskonale sprawdzają umiejętności współpracy, komunikacji i strategicznego myślenia – kluczowe kompetencje w każdej firmie.",
        "Możemy dostosować program do liczebności grupy, budżetu i celów integracyjnych. Zapewniamy również przestrzeń na spotkania i catering."
      ]}
      includes={[
        "Dostosowany pakiet atrakcji dla grupy",
        "Wyłączność na arenę Laser Tag dla firmy",
        "Rywalizacja drużynowa z rankingiem i nagrodami",
        "Przestrzeń konferencyjna na spotkania",
        "Możliwość organizacji grilla w altanie",
        "Catering firmowy (opcjonalnie)",
        "Koordynator imprezy po stronie LaserCity",
        "Faktura VAT"
      ]}
      whyUs={[
        {
          icon: <Building2 className="h-6 w-6 text-secondary" />,
          title: "Doświadczenie z firmami",
          description: "Organizowaliśmy setki imprez firmowych dla firm różnej wielkości."
        },
        {
          icon: <Users className="h-6 w-6 text-secondary" />,
          title: "Grupy każdej wielkości",
          description: "Obsługujemy grupy od 10 do 100+ osób."
        },
        {
          icon: <Trophy className="h-6 w-6 text-secondary" />,
          title: "Rywalizacja zespołowa",
          description: "Turnieje i konkursy integrujące pracowników."
        },
        {
          icon: <Target className="h-6 w-6 text-secondary" />,
          title: "Cele integracyjne",
          description: "Atrakcje budujące współpracę i komunikację w zespole."
        },
        {
          icon: <Handshake className="h-6 w-6 text-secondary" />,
          title: "Indywidualne podejście",
          description: "Dopasowujemy program do potrzeb i celów Twojej firmy."
        },
        {
          icon: <Calendar className="h-6 w-6 text-secondary" />,
          title: "Elastyczne terminy",
          description: "Możliwość organizacji w dni robocze i weekendy."
        }
      ]}
      attractions={[
        "Laser Tag – Paintball Laserowy (turnieje drużynowe)",
        "Paintball Tradycyjny (dla grup 10-30 osób)",
        "Nuclear Box / Saper Box – wyzwania zespołowe",
        "Strefa VR – nowoczesne doświadczenia",
        "Grill w altanie – przestrzeń na integrację"
      ]}
    />
  )
}
