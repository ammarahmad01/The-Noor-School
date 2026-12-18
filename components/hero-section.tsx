"use client"

import { Button } from "@/components/ui/button"
import Image from "next/image"
import { motion, useReducedMotion } from "framer-motion"
import { ArrowDown, ArrowRight, Award, Building2, GraduationCap, TrendingUp } from "lucide-react"
import Link from "next/link"

export default function HeroSection() {
  const shouldReduceMotion = useReducedMotion()

  const handleAdmissions = () => {
    const admissionsSection = document.getElementById("admissions")
    if (admissionsSection) {
      admissionsSection.scrollIntoView({ behavior: shouldReduceMotion ? "auto" : "smooth" })
    }
  }

  return (
    <section
      id="home"
      aria-labelledby="home-title"
      className="relative isolate flex min-h-[calc(100svh-5rem)] items-center overflow-hidden bg-slate-950 pt-20"
    >
      <div aria-hidden="true" className="absolute inset-0">
        <Image
          src="/2.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/95 via-slate-950/80 to-slate-950/25" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-slate-950/20" />
      </div>

      <div className="container relative z-10 mx-auto w-full max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:py-24">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.7, ease: "easeOut" }}
          className="max-w-4xl text-left text-white"
        >
          <div className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold text-blue-50 shadow-lg backdrop-blur-md">
            <Award className="h-5 w-5 shrink-0 text-amber-300" aria-hidden="true" />
            <span>26 years of values-led education</span>
            <span className="hidden text-white/50 sm:inline" aria-hidden="true">·</span>
            <span className="hidden text-blue-100/80 sm:inline">Est. 2001</span>
          </div>

          <p className="mb-4 text-sm font-bold uppercase tracking-[0.24em] text-blue-200">
            Noor Educational System
          </p>
          <h1
            id="home-title"
            className="max-w-4xl text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl"
          >
            Education with values.
            <span className="mt-2 block text-blue-200">A future of possibilities.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-blue-50/90 sm:text-xl">
            From early childhood to college, we help students grow in knowledge, character, and confidence—ready to
            shape a brighter future.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button
              size="lg"
              onClick={handleAdmissions}
              className="h-14 rounded-full bg-amber-300 px-7 text-base font-bold text-slate-950 shadow-xl shadow-amber-950/20 transition hover:bg-amber-200 sm:text-lg"
            >
              Explore 2027 Admissions
              <ArrowRight className="ml-2 h-5 w-5" aria-hidden="true" />
            </Button>
            <Link href="#about">
              <Button
                size="lg"
                variant="outline"
                className="h-14 w-full rounded-full border-white/40 bg-white/10 px-7 text-base font-semibold text-white backdrop-blur-sm transition hover:border-white hover:bg-white hover:text-slate-950 sm:w-auto sm:text-lg"
              >
                Discover Noor
                <ArrowDown className="ml-2 h-4 w-4" aria-hidden="true" />
              </Button>
            </Link>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3 text-sm font-medium text-blue-50/85">
            <Link
              href="/franchise"
              className="inline-flex items-center gap-2 transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-300"
            >
              <Building2 className="h-4 w-4 text-amber-300" aria-hidden="true" />
              Partner with Noor
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
            <Link
              href="/investors"
              className="inline-flex items-center gap-2 transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-300"
            >
              <TrendingUp className="h-4 w-4 text-amber-300" aria-hidden="true" />
              Investor overview
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-white/20 pt-5 text-sm text-blue-50/80">
            <span className="inline-flex items-center gap-2">
              <GraduationCap className="h-4 w-4 text-amber-300" aria-hidden="true" />
              Early years to college
            </span>
            <span className="hidden h-4 w-px bg-white/25 sm:block" aria-hidden="true" />
            <span>FBISE-affiliated education</span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
