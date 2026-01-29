"use client"

import { motion } from "framer-motion"

const companies = [
  "Firma 1", "Firma 2", "Firma 3", "Firma 4", "Firma 5",
  "Firma 6", "Firma 7", "Firma 8", "Firma 9", "Firma 10",
  "Firma 11", "Firma 12", "Firma 13", "Firma 14", "Firma 15",
  "Firma 16", "Firma 17", "Firma 18", "Firma 19", "Firma 20"
]

export function TrustedBySection() {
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
          <span className="inline-block text-sm font-semibold text-secondary uppercase tracking-wider mb-4">
            Zaufali nam
          </span>
          <h2 
            className="text-4xl md:text-5xl font-bold mb-6 text-foreground"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            Firmy, które się u nas bawiły
          </h2>
        </motion.div>

        {/* Logos Grid */}
        <div className="grid grid-cols-4 md:grid-cols-5 lg:grid-cols-10 gap-4">
          {companies.map((company, index) => (
            <motion.div
              key={company}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: 0.02 * index }}
              className="aspect-square bg-card border border-border rounded-lg flex items-center justify-center p-4 hover:border-primary/50 transition-colors"
            >
              <span className="text-xs text-muted-foreground text-center">{company}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
