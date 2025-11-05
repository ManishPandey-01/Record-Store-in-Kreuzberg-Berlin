"use client"

import { useState } from "react"
import DJPoster from "./components/dj-poster"
import ToteBagDesign from "./components/tote-bag-design"

export default function App() {
  const [activeDesign, setActiveDesign] = useState("poster")

  return (
    <div className="min-h-screen bg-[#1a1a1a]">
      {/* Header */}
      <header className="border-b border-[#ff4500] bg-black py-8">
        <div className="mx-auto max-w-7xl px-4">
          <h1
            className="font-mono text-6xl font-black tracking-tighter text-white"
            style={{ letterSpacing: "-0.02em" }}
          >
            SCHALL
          </h1>
          <p className="mt-3 text-sm font-light text-gray-400 tracking-wide">Kreuzberg Record Store & Event Space</p>
          <p className="mt-4 text-xs font-mono text-[#ff4500] tracking-widest uppercase">
            Underground Electronic Heritage • Gritty Meets Minimal
          </p>
        </div>
      </header>

      {/* Navigation */}
      <nav className="border-b border-gray-800 bg-black">
        <div className="mx-auto max-w-7xl px-4">
          <div className="flex gap-8 py-4">
            <button
              onClick={() => setActiveDesign("poster")}
              className={`font-mono text-sm font-bold transition-all ${
                activeDesign === "poster"
                  ? "border-b-2 border-[#ff4500] text-[#ff4500]"
                  : "border-b-2 border-transparent text-gray-400 hover:text-white"
              }`}
            >
              DJ Event Poster
            </button>
            <button
              onClick={() => setActiveDesign("tote")}
              className={`font-mono text-sm font-bold transition-all ${
                activeDesign === "tote"
                  ? "border-b-2 border-[#ff4500] text-[#ff4500]"
                  : "border-b-2 border-transparent text-gray-400 hover:text-white"
              }`}
            >
              Tote Bag Design
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="mx-auto max-w-7xl px-4 py-16">
        <div className="flex flex-col gap-16">
          {/* Brand Story Section */}
          <section className="border border-gray-700 bg-black/50 p-8">
            <div className="grid gap-8 md:grid-cols-2">
              <div className="space-y-4">
                <h3 className="font-mono text-sm font-black text-[#ff4500] uppercase tracking-wider">
                  Electronic Music Heritage
                </h3>
                <p className="text-sm leading-relaxed text-gray-300">
                  Rooted in Kreuzberg's revolutionary techno scene, SCHALL celebrates the underground culture that
                  transformed abandoned warehouses into sonic laboratories. Raw, unpolished, unapologetic—this is where
                  electronic heritage meets grassroots community.
                </p>
              </div>
              <div className="space-y-4">
                <h3 className="font-mono text-sm font-black text-[#ff4500] uppercase tracking-wider">
                  Gritty Meets Minimal
                </h3>
                <p className="text-sm leading-relaxed text-gray-300">
                  Industrial brutalism refined. Graffiti walls alongside surgical typography. Imperfect authenticity
                  paired with curated design precision. Every element serves the experience—nothing excess, nothing
                  wasted.
                </p>
              </div>
            </div>
          </section>

          {/* Preview Section */}
          <div>
            <h2 className="mb-8 font-mono text-2xl font-bold text-white">Preview</h2>
            <div className="rounded-lg bg-gray-900 p-10 shadow-2xl">
              {activeDesign === "poster" ? <DJPoster /> : <ToteBagDesign />}
            </div>
          </div>

          {/* Brand Details Grid */}
          <div className="grid grid-cols-2 gap-8">
            <div className="space-y-4 border-l-2 border-[#ff4500] pl-6">
              <h3 className="font-mono text-lg font-black text-white uppercase tracking-tight">Brand Identity</h3>
              <p className="text-sm leading-relaxed text-gray-300">
                SCHALL captures Kreuzberg's underground electronic heritage with raw brutalism meets curated minimalism.
                Bold typography on industrial foundation, neon accents cutting through darkness.
              </p>
            </div>
            <div className="space-y-4 border-l-2 border-[#ff4500] pl-6">
              <h3 className="font-mono text-lg font-black text-white uppercase tracking-tight">Color Palette</h3>
              <div className="flex gap-4">
                <div
                  className="h-14 w-14 rounded-sm border-2 border-gray-600 shadow-lg"
                  style={{ backgroundColor: "#1a1a1a" }}
                  title="Charcoal"
                />
                <div
                  className="h-14 w-14 rounded-sm shadow-lg"
                  style={{ backgroundColor: "#ff4500" }}
                  title="Neon Orange-Red"
                />
                <div
                  className="h-14 w-14 rounded-sm border border-gray-300 shadow-lg"
                  style={{ backgroundColor: "#f5f1e8" }}
                  title="Off-white Cream"
                />
              </div>
              <p className="text-xs text-gray-400 font-mono">Charcoal • Neon Orange-Red • Cream</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
