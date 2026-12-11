"use client";

import { motion } from "framer-motion";
import StatCounter from "@/components/ui/StatCounter";
import { blogPosts } from "@/lib/data/blog";
import { games } from "@/lib/data/games";

const count = (status: string) => games.filter((g) => g.status === status).length;

const stats = [
  { value: count("released"), label: "Games on Google Play" },
  { value: games.filter((g) => g.trailer).length, label: "Gameplay Trailers" },
  { value: new Set(games.map((g) => g.genre)).size, label: "Game Genres" },
  { value: blogPosts.filter((p) => p.category === "Guides").length, label: "Player Guides" },
];

export default function StatsSection() {
  return (
    <section className="py-16 relative overflow-hidden">
      <div className="absolute inset-0 bg-brand-primary/5 border-y border-brand-primary/15" />
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-brand-primary/5 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
            >
              <StatCounter
                value={stat.value}
                label={stat.label}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
