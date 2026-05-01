"use client"

import { useState } from "react"
import { motion } from "framer-motion"

const videos = [
  { id: 1, category: "medley", url: "https://www.youtube.com/embed/kUhr1Ig_mWU" },
  { id: 2, category: "adoration", url: "https://www.youtube.com/embed/RHsvaF6I398" },
  { id: 3, category: "medley", url: "https://www.youtube.com/embed/cCVqDiEYFhY" },
  { id: 4, category: "generic", url: "https://www.youtube.com/embed/rNyGi0W-Sfw" }
]

export default function Media() {
  const [filter, setFilter] = useState("all")

  const categories = ["all", "medley", "adoration","generic"]
  const filtered = videos.filter(v => filter === "all" || v.category === filter)

  return (
    <div className="pt-32 pb-24 px-6 max-w-7xl mx-auto">

      {/* FILTER (optionnel, tu peux aussi supprimer) */}
      <div className="flex gap-4 mb-12 overflow-x-auto">
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => setFilter(c)}
            className={`px-6 py-2 rounded-full border ${
              filter === c ? "bg-yellow-500 text-white" : "bg-white"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      {/* 🎬 GRID VIDEOS */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filtered.map((video, i) => (
          <motion.div
            key={video.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="aspect-video rounded-2xl overflow-hidden bg-black shadow-lg"
          >
            <iframe
              className="w-full h-full"
              src={video.url + "?rel=0&modestbranding=1"}
              title="video"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </motion.div>
        ))}
      </div>

    </div>
  )
}