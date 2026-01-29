import { AttractionPageTemplate } from "@/components/attraction-page-template"
import { Headset, Gamepad2, Globe, Users, Sparkles, Shield } from "lucide-react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Strefa VR - Wirtualna Rzeczywistość | LaserCity Lublin",
  description: "Strefa VR w LaserCity Lublin - zanurz się w świecie wirtualnej rzeczywistości. Gry, symulatory i niesamowite doświadczenia VR.",
}

export default function StrefaVRPage() {
  return (
    <AttractionPageTemplate
      name="Strefa VR"
      subtitle="Wirtualna Rzeczywistość"
      description={[
        "Strefa VR to miejsce, gdzie możesz zanurzyć się w świecie wirtualnej rzeczywistości. Oferujemy szeroki wybór gier, symulatorów i niesamowitych doświadczeń VR.",
        "Dzięki najnowszej technologii VR przeżyjesz przygody, które wcześniej były niemożliwe - od eksploracji kosmosu, przez przygody w fantasy, po intensywne gry akcji.",
        "Nasze stanowiska VR są wyposażone w sprzęt najwyższej jakości, zapewniający pełne zanurzenie w wirtualnym świecie."
      ]}
      features={[
        {
          icon: <Headset className="h-6 w-6 text-secondary" />,
          title: "Nowoczesny sprzęt",
          description: "Gogle VR najnowszej generacji z wysoką rozdzielczością i płynnym obrazem."
        },
        {
          icon: <Gamepad2 className="h-6 w-6 text-secondary" />,
          title: "Bogata biblioteka gier",
          description: "Dziesiątki gier i doświadczeń VR do wyboru - dla każdego coś ciekawego."
        },
        {
          icon: <Globe className="h-6 w-6 text-secondary" />,
          title: "Różnorodne światy",
          description: "Od spokojnych eksploracji po intensywne gry akcji i survival horrory."
        },
        {
          icon: <Users className="h-6 w-6 text-secondary" />,
          title: "Tryb wieloosobowy",
          description: "Niektóre gry pozwalają na wspólną zabawę w wirtualnym świecie."
        },
        {
          icon: <Sparkles className="h-6 w-6 text-secondary" />,
          title: "Pełne zanurzenie",
          description: "Kontrolery ruchu i śledzenie pozycji dla realistycznego doświadczenia."
        },
        {
          icon: <Shield className="h-6 w-6 text-secondary" />,
          title: "Bezpieczeństwo",
          description: "Instruktaż przed grą i nadzór personelu przez cały czas."
        }
      ]}
      highlights={[
        "Najnowsza technologia VR na rynku",
        "Szeroki wybór gier i doświadczeń",
        "Możliwość gry solo lub z przyjaciółmi",
        "Idealne dla fanów gier i nowych technologii",
        "Regularne aktualizacje biblioteki gier",
        "Profesjonalna obsługa i instruktaż"
      ]}
      duration="15-60 min"
      players="1-4 osoby"
      age="Od 10 lat"
      price="od 30 zł/os"
      color="secondary"
    />
  )
}
