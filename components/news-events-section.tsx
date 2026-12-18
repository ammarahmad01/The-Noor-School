"use client"

import { FadeIn } from "@/components/animations/fade-in"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

export default function NewsEventsSection() {
  return (
    <section id="news" className="py-16">
      <div className="container mx-auto px-4">
        <FadeIn>
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">News & Events</h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Explore highlights from our 25th anniversary celebration and student showcase.
            </p>
            <Link
              href="/events/uraan-26"
              className="mt-6 inline-flex min-h-12 items-center gap-2 rounded-full bg-blue-900 px-6 py-3 font-semibold text-white shadow-lg transition hover:bg-blue-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2 motion-reduce:transition-none"
            >
              Explore URAAN ’26
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
