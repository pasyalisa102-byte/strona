"use client"

import { motion } from "framer-motion"
import { useState } from "react"
import { Dialog, DialogContent } from "@/components/ui/dialog"
import { ChevronLeft, ChevronRight, X } from "lucide-react"

const galleryImages = [
  { id: 1, alt: "Laser Tag Arena", category: "laser-tag" },
  { id: 2, alt: "Laser Shot Strzelnica", category: "laser-shot" },
  { id: 3, alt: "Laser Maze", category: "laser-maze" },
  { id: 4, alt: "VR Experience", category: "vr" },
  { id: 5, alt: "Paintball Action", category: "paintball" },
  { id: 6, alt: "Urodziny w LaserCity", category: "events" },
  { id: 7, alt: "Impreza firmowa", category: "events" },
  { id: 8, alt: "Team Building", category: "events" },
]

export function GallerySection() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null)

  const handlePrev = () => {
    if (selectedImage !== null) {
      setSelectedImage(selectedImage === 0 ? galleryImages.length - 1 : selectedImage - 1)
    }
  }

  const handleNext = () => {
    if (selectedImage !== null) {
      setSelectedImage(selectedImage === galleryImages.length - 1 ? 0 : selectedImage + 1)
    }
  }

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-sm font-semibold text-primary uppercase tracking-wider mb-4">
            Galeria
          </span>
          <h2 
            className="text-4xl md:text-5xl font-bold mb-6 text-foreground"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            Zobacz nas w akcji
          </h2>
        </motion.div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {galleryImages.map((image, index) => (
            <motion.button
              key={image.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.05 * index }}
              onClick={() => setSelectedImage(index)}
              className="group relative aspect-square overflow-hidden rounded-lg bg-muted cursor-pointer"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20 group-hover:opacity-0 transition-opacity" />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-foreground/50 text-sm">{image.alt}</span>
              </div>
              <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/20 transition-colors flex items-center justify-center">
                <span className="text-foreground opacity-0 group-hover:opacity-100 transition-opacity text-sm font-medium">
                  Zobacz więcej
                </span>
              </div>
            </motion.button>
          ))}
        </div>

        {/* Lightbox Dialog */}
        <Dialog open={selectedImage !== null} onOpenChange={() => setSelectedImage(null)}>
          <DialogContent className="max-w-4xl bg-background/95 backdrop-blur-sm border-border p-0">
            <div className="relative aspect-video bg-muted flex items-center justify-center">
              <span className="text-foreground/50">
                {selectedImage !== null && galleryImages[selectedImage].alt}
              </span>
              
              {/* Navigation */}
              <button 
                onClick={handlePrev}
                className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-background/80 flex items-center justify-center hover:bg-background transition-colors"
                aria-label="Poprzednie zdjęcie"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>
              <button 
                onClick={handleNext}
                className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-background/80 flex items-center justify-center hover:bg-background transition-colors"
                aria-label="Następne zdjęcie"
              >
                <ChevronRight className="h-6 w-6" />
              </button>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </section>
  )
}
