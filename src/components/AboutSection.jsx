"use client";
import React from "react";
import Image from "next/image";

const tracks = [
  {
    icon: "🎣",
    code: "GATE-01",
    name: "Fish Hunt",
    desc: "Dive deep into the unknown and hunt for hidden answers. Strategy meets survival.",
  },
  {
    icon: "🌀",
    code: "GATE-02",
    name: "Echoing Realm",
    desc: "A dimension of sound and signals. Decode frequencies from the other side.",
  },
  {
    icon: "👾",
    code: "GATE-03",
    name: "Stranger Codes",
    desc: "Decipher enigmatic challenges. The code is the gate — crack it to enter.",
  },
  {
    icon: "🔨",
    code: "GATE-04",
    name: "Hackauction",
    desc: "Bid your skills. Build your future. A hackathon with stakes from the upside down.",
  },
  {
    icon: "🔭",
    code: "GATE-05",
    name: "Project Showcase",
    desc: "Illuminate the dark with your innovations. Let your projects defy the ordinary.",
  },
  {
    icon: "⚡",
    code: "GATE-06",
    name: "Runtime Rush",
    desc: "60 minutes. Pure competitive programming. Clock ticking. No second chances.",
  },
  {
    icon: "🚪",
    code: "GATE-07",
    name: "Breakout Rooms",
    desc: "Escape the Upside Down — solve puzzles, crack codes, and find your way back.",
  },
  {
    icon: "🐉",
    code: "GATE-08",
    name: "Dungeons & Dragons",
    desc: "Roll the dice. Navigate quests. Every decision shapes your fate in the dungeon.",
  },
  {
    icon: "📹",
    code: "GATE-09",
    name: "Raw Reality",
    desc: "Unfiltered. Unscripted. A raw showcase of real-world tech and bold ideas.",
  },
];

const stats = [
  { value: "4.0", label: "Edition" },
  { value: "500+", label: "Participants" },
  { value: "9", label: "Events" },
  { value: "∞", label: "Dimensions" },
];

const ticker = [
  "INFUTURUM 4.0 — WHERE TECHNOLOGY MEETS THE UPSIDE DOWN",
  "FISH HUNT · ECHOING REALM · STRANGER CODES · HACKAUCTION",
  "PROJECT SHOWCASE · RUNTIME RUSH · BREAKOUT ROOMS",
  "DUNGEONS & DRAGONS · RAW REALITY",
  "REGISTER NOW · LIMITED SLOTS AVAILABLE",
  "THE GATE IS OPEN — DARE TO ENTER",
];

export default function AboutSection() {
  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-black text-[#e5e5e5] font-inter">

      {/* ─── LAYERED BACKGROUNDS ─────────────────────────────────── */}
      {/* Layer 1: Tech banner — primary BG */}
      <div className="absolute inset-0 z-0">
        <Image src="/tech_banner.png" alt="Infuturum Background" fill className="object-cover opacity-35" priority />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/20 to-black/90" />
      </div>
      {/* Layer 2: Upside-down forest — bottom accent */}
      <div className="absolute bottom-0 left-0 w-full h-[45vh] z-0 opacity-20 pointer-events-none">
        <Image src="/upside_down_forest.png" alt="Upside Down" fill className="object-cover object-bottom" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-transparent" />
      </div>
      {/* Layer 3: Hawkins town — right side */}
      <div className="absolute top-0 right-0 w-[40vw] h-[60vh] z-0 opacity-15 pointer-events-none">
        <Image src="/hawkins_town.png" alt="Hawkins" fill className="object-cover object-top" />
        <div className="absolute inset-0 bg-gradient-to-l from-transparent via-black/60 to-black" />
      </div>
      {/* Layer 4: Demogorgon — far right fade */}
      <div className="absolute bottom-0 right-0 w-[28vw] h-[55vh] z-0 opacity-15 pointer-events-none">
        <Image src="/demogorgon.png" alt="The Creature" fill className="object-cover object-top" />
        <div className="absolute inset-0 bg-gradient-to-tl from-transparent via-black/60 to-black" />
      </div>

      {/* Vignette */}
      <div className="vignette-overlay z-10" />

      {/* Floating particles */}
      {[...Array(8)].map((_, i) => (
        <div
          key={i}
          className="absolute rounded-full bg-red-600 mix-blend-screen filter blur-[2px] opacity-0"
          style={{
            width: `${5 + i * 2}px`, height: `${5 + i * 2}px`,
            left: `${5 + i * 12}%`, top: 0,
            animation: `particles ${8 + i * 2}s ease-in-out infinite`,
            animationDelay: `${i * 1.2}s`,
            zIndex: 11,
          }}
        />
      ))}

      {/* ─── MAIN CONTENT ─────────────────────────────────────────── */}
      <div className="relative z-20 flex flex-col min-h-screen">

        {/* TOP BAR */}
        <header className="flex items-center justify-between px-6 md:px-14 pt-6 pb-3 border-b border-red-900/40 backdrop-blur-sm bg-black/30">
          <span className="font-creepster text-red-600 text-base md:text-xl tracking-widest animate-flicker text-glow-red">
            TECH CLUB
          </span>
          <span className="text-neutral-600 text-[10px] md:text-xs font-mono uppercase tracking-widest hidden sm:block">
            CLASSIFIED · ANNUAL EVENT
          </span>
          <span className="font-creepster text-red-800 text-base md:text-xl tracking-widest">
            EDITION IV
          </span>
        </header>

        {/* ── HERO ───────────────────────────────────────────────────── */}
        <section className="flex flex-col items-center justify-center pt-10 pb-6 px-4 text-center">
          <p className="text-red-700 uppercase tracking-[0.5em] text-[10px] md:text-xs mb-3 font-mono">
            Annual Tech Club Event · 2025
          </p>

          {/* Main Event Title */}
          <h1 className="font-creepster text-6xl md:text-[7rem] lg:text-[9rem] leading-none tracking-widest text-transparent bg-clip-text bg-gradient-to-b from-red-400 via-red-600 to-red-950 text-glow-red animate-flicker uppercase">
            Infuturum
          </h1>
          <div className="flex items-center gap-4 mt-1 mb-5">
            <div className="h-[2px] w-16 md:w-28 bg-gradient-to-r from-transparent to-red-700" />
            <span className="font-creepster text-3xl md:text-5xl text-red-500/80 tracking-[0.5em]">4.0</span>
            <div className="h-[2px] w-16 md:w-28 bg-gradient-to-l from-transparent to-red-700" />
          </div>

          {/* Tagline */}
          <p className="font-mono text-neutral-400 text-sm md:text-base max-w-xl leading-relaxed">
            <span className="text-red-500">"</span>
            Where Technology Meets The Upside Down
            <span className="text-red-500">"</span>
          </p>
        </section>

        {/* ── STATS BAR ─────────────────────────────────────────────── */}
        <div className="grid grid-cols-4 border-y border-red-900/30 mx-6 md:mx-14 bg-black/40 backdrop-blur-sm mb-8">
          {stats.map(({ value, label }) => (
            <div key={label} className="flex flex-col items-center py-4 border-r border-red-900/20 last:border-r-0 group hover:bg-red-900/10 transition-colors duration-300">
              <span className="font-creepster text-2xl md:text-4xl text-red-500 text-glow-red group-hover:animate-flicker">{value}</span>
              <span className="font-mono text-[9px] md:text-xs text-neutral-500 uppercase tracking-widest mt-1">{label}</span>
            </div>
          ))}
        </div>

        {/* ── ABOUT + EVENTS GRID ────────────────────────────────────── */}
        <section className="flex-1 grid grid-cols-1 lg:grid-cols-5 gap-6 px-6 md:px-14 pb-10">

          {/* LEFT: About the Event */}
          <div className="lg:col-span-2 flex flex-col gap-5">

            {/* About Card */}
            <div className="relative bg-neutral-950/85 border border-red-900/50 rounded-lg p-6 shadow-[0_0_40px_rgba(200,0,0,0.2)] group hover:shadow-[0_0_60px_rgba(255,10,10,0.3)] transition-shadow duration-500 flex-1">
              <div className="absolute top-0 left-0 w-5 h-5 border-t-2 border-l-2 border-red-600" />
              <div className="absolute bottom-0 right-0 w-5 h-5 border-b-2 border-r-2 border-red-600" />
              <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-red-900 via-red-600 to-red-900 opacity-60 group-hover:opacity-100 transition-opacity" />

              <h2 className="font-creepster text-2xl md:text-3xl text-red-500 tracking-widest mb-4 text-glow-red uppercase">
                About The Event
              </h2>

              <p className="text-neutral-400 leading-relaxed text-sm md:text-base mb-5">
                <span className="text-red-400 font-semibold">Infuturum 4.0</span> is the flagship annual event of our Tech Club — a celebration of innovation, creativity, and technology. This year, we flip reality upside down with a <span className="text-red-400">Stranger Things</span> theme that blurs the line between the digital world and the supernatural.
              </p>
              <p className="text-neutral-500 leading-relaxed text-sm">
                Whether you're a seasoned developer, a curious beginner, or someone who just loves the thrill of competition — Infuturum has a gate open for you.
              </p>

              {/* Event Meta */}
              <div className="mt-6 space-y-2 text-xs font-mono border-t border-red-900/30 pt-4">
                {[
                  ["Organizer", "The Tech Club"],
                  ["Edition", "4.0 — Stranger Things"],
                  ["Format", "In-person · Multi-event"],
                  ["Status", "🔴 GATES OPEN SOON"],
                ].map(([k, v]) => (
                  <div key={k} className="flex justify-between border-b border-red-900/10 pb-1">
                    <span className="text-red-800 uppercase tracking-wider">{k}</span>
                    <span className="text-neutral-300">{v}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA */}
            <button className="w-full py-4 px-6 bg-red-950/20 border-2 border-red-700 text-red-400 font-creepster text-xl md:text-2xl tracking-widest uppercase hover:bg-red-900/40 hover:text-white hover:border-red-400 hover:shadow-[0_0_25px_rgba(255,10,10,0.6)] transition-all duration-300 rounded">
              ⚡ Register Now ⚡
            </button>
          </div>

          {/* RIGHT: Events / Tracks Grid */}
          <div className="lg:col-span-3 flex flex-col gap-5">
            <h2 className="font-creepster text-2xl md:text-3xl text-red-500 tracking-widest text-glow-red uppercase">
              Enter The Gates
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {tracks.map((track) => (
                <div
                  key={track.code}
                  className="relative bg-neutral-950/80 border border-red-900/30 rounded-lg p-4 group hover:border-red-700/60 hover:bg-red-950/20 hover:shadow-[0_0_20px_rgba(255,10,10,0.15)] transition-all duration-400 cursor-default"
                >
                  <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-red-900/0 via-red-700/50 to-red-900/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="flex items-start gap-3">
                    <span className="text-2xl flex-shrink-0 mt-0.5">{track.icon}</span>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-creepster text-lg text-red-400 tracking-wider group-hover:text-glow-red group-hover:animate-flicker">
                          {track.name}
                        </span>
                        <span className="font-mono text-[9px] text-red-900 uppercase tracking-widest hidden sm:block">
                          [{track.code}]
                        </span>
                      </div>
                      <p className="text-neutral-500 text-xs leading-relaxed group-hover:text-neutral-400 transition-colors">
                        {track.desc}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Photo strip */}
            <div className="grid grid-cols-3 gap-3 mt-1">
              {[
                { src: "/tech_banner.png", label: "Tech · Reimagined" },
                { src: "/upside_down_forest.png", label: "The Upside Down" },
                { src: "/demogorgon.png", label: "Face Your Fear" },
              ].map(({ src, label }) => (
                <div key={src} className="relative rounded overflow-hidden border border-red-900/30 group h-24 md:h-32">
                  <Image src={src} alt={label} fill className="object-cover opacity-50 group-hover:opacity-80 group-hover:scale-105 transition-all duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                  <span className="absolute bottom-1.5 left-0 right-0 text-center text-[9px] font-mono text-neutral-400 uppercase tracking-widest px-1">
                    {label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── SCROLLING TICKER ─────────────────────────────────────── */}
        <footer className="border-t border-red-900/40 bg-black/80 py-2 overflow-hidden">
          <div
            className="whitespace-nowrap font-mono text-xs text-red-700"
            style={{ display: "inline-block", animation: "ticker 28s linear infinite" }}
          >
            {[...ticker, ...ticker].map((s, i) => (
              <span key={i} className="mx-10">■ {s}</span>
            ))}
          </div>
        </footer>
      </div>

      <style>{`
        @keyframes ticker {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
}


