import { HeroSection } from "@/components/sections/hero-section"

export default function PaintballRegulaminPage() {
    return (
        <div className="min-h-screen pt-24 pb-16">
            <div className="container mx-auto px-4">
                <h1 className="text-4xl font-bold mb-8 text-foreground" style={{ fontFamily: 'var(--font-heading)' }}>Regulamin Paintball</h1>
                <article className="prose prose-invert max-w-none">
                    <p className="text-muted-foreground">
                        Strona w trakcie aktualizacji. Regulamin paintballa dostępny jest w lokalu.
                    </p>
                </article>
            </div>
        </div>
    )
}
