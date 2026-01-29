"use client"

import { motion } from "framer-motion"
import { Gamepad2, Users, Calendar, Star } from "lucide-react"

const stats = [
  {
    icon: Gamepad2,
    value: "6",
    label: "Rodzajów Atrakcji",
    color: "text-primary"
  },
  {
    icon: Users,
    value: "239k+",
    label: "Graczy LaserCity",
    color: "text-secondary"
  },
  {
    icon: Calendar,
    value: "10+",
    label: "Lat Doświadczenia",
    color: "text-primary"
  },
  {
    icon: Star,
    value: "4.6",
    label: "Ocena na Google",
    color: "text-secondary"
  }
]

export function StatsSection() {
  return (
    <section className="py-16 bg-card border-y border-border">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 * index }}
              className="text-center"
            >
              <div className={`inline-flex items-center justify-center w-14 h-14 rounded-full bg-muted mb-4`}>
                <stat.icon className={`h-7 w-7 ${stat.color}`} />
              </div>
              <div 
                className={`text-4xl md:text-5xl font-bold mb-2 ${stat.color}`}
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                {stat.value}
              </div>
              <div className="text-sm text-muted-foreground">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
