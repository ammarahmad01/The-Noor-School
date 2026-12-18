"use client"

import Image from "next/image"
import { useEffect, useState, type MouseEvent, type ReactNode } from "react"
import { motion, useReducedMotion } from "framer-motion"
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  Award,
  Lightbulb,
  Mic2,
  Sparkles,
} from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog"

type GalleryCategory =
  | "Opening & Welcome"
  | "Chief Guests"
  | "Tableaux & Performances"
  | "Science Exhibition"
  | "Student Activities"
  | "Memorable Moments"

type GalleryPhoto = {
  src: string
  alt: string
  caption: string
  category: GalleryCategory
  shape?: "wide" | "portrait"
}

const image = (filename: string) => `/uraan/${filename}`

const eventPhotos: GalleryPhoto[] = [
  {
    src: image("IMG_6076.JPG"),
    alt: "Students perform on stage as families watch at URAAN ’26",
    caption: "A stage full of young talent",
    category: "Opening & Welcome",
    shape: "wide",
  },
  {
    src: image("IMG_5972.JPG"),
    alt: "Students perform together on the URAAN ’26 stage",
    caption: "The celebration begins",
    category: "Tableaux & Performances",
  },
  {
    src: image("IMG_5983.JPG"),
    alt: "A speaker addresses the URAAN ’26 audience from the podium",
    caption: "A welcome from the stage",
    category: "Opening & Welcome",
    shape: "portrait",
  },
  {
    src: image("IMG_5994.JPG"),
    alt: "Students perform beneath the URAAN ’26 anniversary backdrop",
    caption: "Moments under the URAAN ’26 banner",
    category: "Tableaux & Performances",
    shape: "wide",
  },
  {
    src: image("IMG_6011.JPG"),
    alt: "Students present a performance on stage",
    caption: "A confident stage debut",
    category: "Tableaux & Performances",
  },
  {
    src: image("IMG_6024.JPG"),
    alt: "Students take part in a group performance",
    caption: "Working together on stage",
    category: "Student Activities",
  },
  {
    src: image("IMG_6046.JPG"),
    alt: "Students share a presentation at the event",
    caption: "Young voices, big ideas",
    category: "Student Activities",
    shape: "portrait",
  },
  {
    src: image("IMG_6065.JPG"),
    alt: "Students raise their hands during a stage performance",
    caption: "A joyful performance",
    category: "Tableaux & Performances",
  },
  {
    src: image("IMG_6079.JPG"),
    alt: "A student presents a creative project at the science exhibition",
    caption: "Sharing a project with visitors",
    category: "Science Exhibition",
    shape: "portrait",
  },
  {
    src: image("IMG_6081.JPG"),
    alt: "A student stands beside a science exhibition model",
    caption: "Ideas made tangible",
    category: "Science Exhibition",
  },
  {
    src: image("IMG_6083.JPG"),
    alt: "A student-built model displayed at the URAAN ’26 science exhibition",
    caption: "A closer look at student innovation",
    category: "Science Exhibition",
    shape: "portrait",
  },
  {
    src: image("IMG_6088.JPG"),
    alt: "A student presents a science project at the exhibition",
    caption: "Curiosity on display",
    category: "Science Exhibition",
  },
  {
    src: image("IMG_6095.JPG"),
    alt: "A colorful student project at the science exhibition",
    caption: "Creative thinking in action",
    category: "Science Exhibition",
    shape: "portrait",
  },
  {
    src: image("IMG_6104.JPG"),
    alt: "A student explains a science exhibition project",
    caption: "Learning through making",
    category: "Science Exhibition",
  },
  {
    src: image("IMG_6135.JPG"),
    alt: "Students perform together beneath the URAAN ’26 backdrop",
    caption: "A moment in the spotlight",
    category: "Tableaux & Performances",
    shape: "wide",
  },
  {
    src: image("IMG_6149.JPG"),
    alt: "A student speaks on stage at URAAN ’26",
    caption: "Sharing the stage",
    category: "Student Activities",
    shape: "portrait",
  },
  {
    src: image("IMG_6190.JPG"),
    alt: "Students perform in colorful costumes on stage",
    caption: "A story told through performance",
    category: "Tableaux & Performances",
  },
  {
    src: image("IMG_6192.JPG"),
    alt: "Students perform with the Pakistan flag on stage",
    caption: "A tableaux celebrating Pakistan",
    category: "Tableaux & Performances",
    shape: "wide",
  },
  {
    src: image("IMG_6207.JPG"),
    alt: "A student gives a presentation from the URAAN ’26 stage",
    caption: "A confident presentation",
    category: "Opening & Welcome",
    shape: "portrait",
  },
  {
    src: image("IMG_6221.JPG"),
    alt: "A speaker addresses guests and families at URAAN ’26",
    caption: "Words that inspire",
    category: "Opening & Welcome",
    shape: "portrait",
  },
  {
    src: image("IMG_6270.JPG"),
    alt: "Air Marshal (R) Farooq Habib receives a URAAN ’26 chief guest plaque",
    caption: "Recognizing our distinguished chief guest",
    category: "Chief Guests",
    shape: "wide",
  },
  {
    src: image("IMG_6274.JPG"),
    alt: "Air Marshal (R) Farooq Habib speaks at the URAAN ’26 celebration",
    caption: "An address from our chief guest",
    category: "Chief Guests",
    shape: "portrait",
  },
  {
    src: image("IMG_6285.JPG"),
    alt: "Students participate in an event activity",
    caption: "Taking part and having fun",
    category: "Student Activities",
  },
  {
    src: image("IMG_6313.JPG"),
    alt: "Students present a performance on the URAAN ’26 stage",
    caption: "Celebrating student creativity",
    category: "Tableaux & Performances",
  },
  {
    src: image("IMG_6321.JPG"),
    alt: "Guests explore student projects at the exhibition",
    caption: "Visitors discover student projects",
    category: "Science Exhibition",
    shape: "wide",
  },
  {
    src: image("IMG_6337.JPG"),
    alt: "Students perform a skit together on stage",
    caption: "A skit with a message",
    category: "Tableaux & Performances",
  },
  {
    src: image("IMG_6342.JPG"),
    alt: "Students act out a scene during a stage performance",
    caption: "Bringing a story to life",
    category: "Tableaux & Performances",
    shape: "wide",
  },
  {
    src: image("IMG_6358.JPG"),
    alt: "A distinguished guest speaks at the URAAN ’26 celebration",
    caption: "A message for the next generation",
    category: "Chief Guests",
    shape: "portrait",
  },
  {
    src: image("IMG_6361.JPG"),
    alt: "Students and guests gather for a presentation at URAAN ’26",
    caption: "A proud moment together",
    category: "Memorable Moments",
    shape: "wide",
  },
  {
    src: image("IMG_6371.JPG"),
    alt: "A guest shares remarks from the URAAN ’26 stage",
    caption: "An inspiring address",
    category: "Chief Guests",
    shape: "portrait",
  },
  {
    src: image("IMG_6379.JPG"),
    alt: "Guests and school representatives pose together at URAAN ’26",
    caption: "A celebration shared by the community",
    category: "Memorable Moments",
    shape: "wide",
  },
]

const filters: Array<"All Moments" | GalleryCategory> = [
  "All Moments",
  "Opening & Welcome",
  "Chief Guests",
  "Tableaux & Performances",
  "Science Exhibition",
  "Student Activities",
  "Memorable Moments",
]

const highlights = [
  {
    title: "Tableaux & Performances",
    description:
      "Our little stars took the stage with colourful tableaux and delightful performances, expressing creativity, confidence and talent.",
    src: image("IMG_6192.JPG"),
    alt: "Students perform a tableaux with the Pakistan flag",
    icon: Sparkles,
  },
  {
    title: "Skits & Presentations",
    description:
      "Meaningful and entertaining performances by our young learners, combining creativity with powerful messages.",
    src: image("IMG_6337.JPG"),
    alt: "Students perform a skit on stage",
    icon: Mic2,
  },
  {
    title: "Science Exhibition",
    description:
      "Young innovators showcased thoughtfully designed projects, demonstrating curiosity, scientific knowledge and innovative thinking.",
    src: image("IMG_6083.JPG"),
    alt: "Student project displayed at the science exhibition",
    icon: Lightbulb,
  },
  {
    title: "Student Talent Showcase",
    description:
      "Celebrating the abilities, confidence and creativity of our students through engaging activities and performances.",
    src: image("IMG_6046.JPG"),
    alt: "Students share their work at the event",
    icon: Award,
  },
]

function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode
  className?: string
  delay?: number
}) {
  const reduceMotion = useReducedMotion()

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 24 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: reduceMotion ? 0 : 0.6, delay: reduceMotion ? 0 : delay }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

function SectionHeading({
  id,
  eyebrow,
  title,
  description,
}: {
  id?: string
  eyebrow: string
  title: string
  description?: string
}) {
  return (
    <div className="mx-auto mb-12 max-w-3xl text-center">
      <p className="mb-3 text-xs font-bold uppercase tracking-[0.24em] text-blue-700">{eyebrow}</p>
      <h2 id={id} className="text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl md:text-5xl">
        {title}
      </h2>
      {description && (
        <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
          {description}
        </p>
      )}
    </div>
  )
}

export default function Uraan26EventPage() {
  const reduceMotion = useReducedMotion()
  const [activeFilter, setActiveFilter] = useState<(typeof filters)[number]>("All Moments")
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null)

  const visiblePhotos =
    activeFilter === "All Moments"
      ? eventPhotos
      : eventPhotos.filter((photo) => photo.category === activeFilter)

  useEffect(() => {
    if (selectedIndex === null) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") {
        setSelectedIndex((current) =>
          current === null ? null : (current + 1) % visiblePhotos.length,
        )
      }
      if (event.key === "ArrowLeft") {
        setSelectedIndex((current) =>
          current === null
            ? null
            : (current - 1 + visiblePhotos.length) % visiblePhotos.length,
        )
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [selectedIndex, visiblePhotos.length])

  const scrollToHighlights = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault()
    document.getElementById("highlights")?.scrollIntoView({
      behavior: reduceMotion ? "auto" : "smooth",
    })
  }

  const moveLightbox = (direction: -1 | 1) => {
    setSelectedIndex((current) =>
      current === null
        ? null
        : (current + direction + visiblePhotos.length) % visiblePhotos.length,
    )
  }

  const selectedPhoto = selectedIndex === null ? null : visiblePhotos[selectedIndex]

  return (
    <>
      <section
        aria-labelledby="uraan-title"
        className="relative isolate flex min-h-[min(900px,100svh)] items-center overflow-hidden bg-slate-950 pt-24 text-white"
      >
        <Image
          src={image("IMG_6076.JPG")}
          alt="Students performing before families at URAAN ’26"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 -z-0 bg-gradient-to-r from-slate-950/90 via-slate-950/65 to-slate-950/25" />
        <div className="absolute inset-0 -z-0 bg-gradient-to-t from-slate-950/65 via-transparent to-slate-950/25" />

        <div className="container relative z-10 mx-auto grid max-w-7xl gap-12 px-4 pb-20 pt-16 sm:px-6 lg:grid-cols-[1.2fr_0.8fr] lg:items-center lg:px-8 lg:py-28">
          <div className="max-w-3xl">
            <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-amber-200/40 bg-slate-950/30 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-amber-200 backdrop-blur">
              <Award className="h-4 w-4" />
              25 Years of Excellence
            </p>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.32em] text-blue-100 sm:text-base">
              Noor Educational System presents
            </p>
            <h1
              id="uraan-title"
              className="font-serif text-6xl font-bold leading-[0.95] tracking-tight sm:text-7xl md:text-8xl lg:text-9xl"
            >
              URAAN
              <span className="ml-3 align-top font-sans text-3xl font-medium text-amber-300 sm:text-4xl md:text-5xl">
                ’26
              </span>
            </h1>
            <div className="my-7 h-px w-28 bg-amber-300" />
            <h2 className="max-w-2xl text-2xl font-semibold leading-snug sm:text-3xl">
              Celebrating 25 Years of Excellence!
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-7 text-blue-50/90 sm:text-lg">
              الحمدللہ! Celebrating 25 years of educational excellence, character
              building, creativity and countless dreams taking flight.
            </p>
            <a
              href="#highlights"
              onClick={scrollToHighlights}
              className="mt-8 inline-flex min-h-12 items-center gap-3 rounded-full bg-amber-300 px-6 py-3 font-semibold text-slate-950 shadow-lg shadow-amber-950/20 transition hover:bg-amber-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900 motion-reduce:transition-none"
            >
              Explore Event Highlights
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <div className="hidden justify-self-end lg:block">
            <div className="relative flex h-52 w-52 items-center justify-center rounded-full border border-amber-200/50 bg-slate-950/25 text-center shadow-2xl shadow-black/20 backdrop-blur-sm xl:h-60 xl:w-60">
              <div className="absolute inset-3 rounded-full border border-dashed border-amber-100/40" />
              <div>
                <Award className="mx-auto mb-2 h-8 w-8 text-amber-300" aria-hidden="true" />
                <span className="block text-5xl font-bold text-amber-200 xl:text-6xl">25</span>
                <span className="mt-1 block text-xs font-semibold uppercase tracking-[0.2em] text-white">
                  Years
                </span>
                <span className="mt-2 block text-[10px] uppercase tracking-[0.18em] text-blue-100/80">
                  2001 — 2026
                </span>
              </div>
            </div>
          </div>
        </div>
        <span className="sr-only">Noor Educational System, established in 2001</span>
      </section>

      <section aria-labelledby="about-uraan-title" className="bg-white py-20 sm:py-28">
        <div className="container mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-20 lg:px-8">
          <Reveal className="relative">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] shadow-2xl shadow-blue-950/10">
              <Image
                src={image("IMG_5994.JPG")}
                alt="Students perform at the URAAN ’26 anniversary celebration"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-5 right-5 rounded-2xl border border-amber-200 bg-white px-5 py-4 shadow-xl sm:right-8">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-blue-700">A milestone year</p>
              <p className="mt-1 text-xl font-bold text-slate-900">2001 <span className="text-amber-500">→</span> 2026</p>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.24em] text-blue-700">A quarter-century of learning</p>
            <h2 id="about-uraan-title" className="text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
              A Journey Worth Celebrating
            </h2>
            <p className="mt-6 text-lg leading-8 text-slate-600">
              الحمدللہ! Noor Educational System proudly celebrated 25 years of its
              educational and character-building journey through URAAN ’26 — a
              vibrant showcase of young talent, creativity, confidence and
              achievement.
            </p>
            <p className="mt-4 text-lg leading-8 text-slate-600">
              The event brought together students, parents, teachers and
              distinguished guests to celebrate the spirit of learning and the
              remarkable potential of our young generation.
            </p>
            <div className="mt-8 flex items-center gap-3 border-l-2 border-amber-400 pl-4 text-sm font-medium text-slate-700">
              <Sparkles className="h-5 w-5 shrink-0 text-amber-500" aria-hidden="true" />
              Where young dreams found their wings
            </div>
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="guests-title" className="bg-[#f5f8fc] py-20 sm:py-28">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            id="guests-title"
            eyebrow="A gathering of inspiration"
            title="Honourable Guests, Inspiring Words"
            description="Our distinguished guests addressed students and parents, sharing valuable insights on education, character, leadership and the responsibilities of the next generation."
          />
          <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-2">
            <Reveal>
              <article className="h-full overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm motion-safe:transition motion-safe:hover:-translate-y-1 motion-safe:hover:shadow-xl">
                <div className="relative aspect-square bg-slate-100">
                  <Image
                    src={image("IMG_6270.JPG")}
                    alt="Air Marshal (R) Farooq Habib receiving his URAAN ’26 chief guest plaque"
                    fill
                    sizes="(min-width: 768px) 45vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-6 sm:p-8">
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-700">Distinguished Guest</p>
                  <h3 className="mt-3 text-2xl font-bold text-slate-950">Air Marshal (R) Farooq Habib</h3>
                  <p className="mt-2 text-base font-medium text-slate-600">Vice President, Alkhidmat Foundation Pakistan</p>
                </div>
              </article>
            </Reveal>
            <Reveal delay={0.1}>
              <article className="h-full overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm motion-safe:transition motion-safe:hover:-translate-y-1 motion-safe:hover:shadow-xl">
                <div className="relative aspect-square bg-slate-100">
                  <Image
                    src={image("IMG_6244.JPG")}
                    alt="Ms. Rashida Kousar speaking at URAAN ’26"
                    fill
                    sizes="(min-width: 768px) 45vw, 100vw"
                    className="object-cover object-[center_30%]"
                  />
                </div>
                <div className="p-6 sm:p-8">
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-700">Distinguished Guest</p>
                  <h3 className="mt-3 text-2xl font-bold text-slate-950">Ms. Rashida Kousar</h3>
                  <p className="mt-2 text-base font-medium text-slate-600">Former Principal, Noor School &amp; College</p>
                </div>
              </article>
            </Reveal>
          </div>
        </div>
      </section>

      <section aria-labelledby="welcome-title" className="overflow-hidden bg-white py-20 sm:py-28">
        <div className="container mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20 lg:px-8">
          <Reveal>
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.24em] text-blue-700">Opening address</p>
            <h2 id="welcome-title" className="text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
              A Warm Welcome to URAAN ’26
            </h2>
            <h3 className="mt-6 text-xl font-semibold text-blue-800">Ms. Tooba Tariq</h3>
            <p className="mt-1 text-sm font-medium uppercase tracking-[0.16em] text-slate-500">Principal</p>
            <p className="mt-5 text-lg leading-8 text-slate-600">
              The celebration commenced with a warm and inspiring welcome address
              by our respected Principal, Ms. Tooba Tariq, setting the tone for
              a day filled with joy, creativity and unforgettable memories.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] bg-slate-100 shadow-2xl shadow-blue-950/10">
              <Image
                src={image("IMG_5983.JPG")}
                alt="A speaker delivers a welcome address from the URAAN ’26 podium"
                fill
                sizes="(min-width: 1024px) 55vw, 100vw"
                className="object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/80 to-transparent p-6 pt-20">
                <p className="text-sm font-semibold text-white">A day of joy, creativity and shared memories</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section id="highlights" aria-labelledby="highlights-title" className="bg-[#f5f8fc] py-20 sm:py-28">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            id="highlights-title"
            eyebrow="The best of URAAN"
            title="A Celebration of Talent and Creativity"
            description="A day of imagination, confidence and discovery — brought to life by Noor's students."
          />
          <div className="grid gap-6 sm:grid-cols-2">
            {highlights.map((highlight, index) => (
              <Reveal key={highlight.title} delay={index * 0.05}>
                <article className="group grid h-full overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm motion-safe:transition motion-safe:hover:-translate-y-1 motion-safe:hover:shadow-xl md:grid-cols-[0.95fr_1.05fr]">
                  <div className="relative aspect-[4/3] min-h-48 overflow-hidden md:aspect-auto">
                    <Image
                      src={highlight.src}
                      alt={highlight.alt}
                      fill
                      sizes="(min-width: 768px) 25vw, 100vw"
                      quality={70}
                      className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-col justify-center p-6 sm:p-7">
                    <highlight.icon className="h-6 w-6 text-amber-500" aria-hidden="true" />
                    <h3 className="mt-4 text-xl font-bold text-slate-950">{highlight.title}</h3>
                    <p className="mt-3 text-sm leading-6 text-slate-600">{highlight.description}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="science-title" className="bg-slate-950 py-20 text-white sm:py-28">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
            <Reveal>
              <div className="grid grid-cols-2 gap-3 sm:gap-4">
                <div className="relative col-span-2 aspect-[16/9] overflow-hidden rounded-3xl">
                  <Image
                    src={image("IMG_6104.JPG")}
                    alt="Students present their science exhibition projects"
                    fill
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    quality={70}
                    className="object-cover"
                  />
                </div>
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                  <Image
                    src={image("IMG_6081.JPG")}
                    alt="A student stands beside a science model"
                    fill
                    sizes="(min-width: 1024px) 25vw, 50vw"
                    quality={70}
                    className="object-cover"
                  />
                </div>
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                  <Image
                    src={image("IMG_6095.JPG")}
                    alt="A colorful model created for the science exhibition"
                    fill
                    sizes="(min-width: 1024px) 25vw, 50vw"
                    quality={70}
                    className="object-cover"
                  />
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.24em] text-amber-300">Young innovators at work</p>
              <h2 id="science-title" className="text-3xl font-bold tracking-tight sm:text-4xl">
                Where Curiosity Turns into Creativity!
              </h2>
              <p className="mt-6 text-lg leading-8 text-blue-100/85">
                A world of ideas, innovation and discovery came alive at the
                Science Exhibition of URAAN ’26.
              </p>
              <p className="mt-4 leading-7 text-blue-100/75">
                Our young innovators amazed everyone with their meaningful,
                creative and thoughtfully designed projects, demonstrating how
                curiosity, imagination and scientific knowledge can come
                together to create something extraordinary.
              </p>
              <p className="mt-4 leading-7 text-blue-100/75">
                From exploring scientific concepts to presenting practical
                solutions, our students showed that science is not just about
                learning facts; it is about asking questions, thinking
                critically and finding new possibilities.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section id="gallery" aria-labelledby="gallery-title" className="bg-white py-20 sm:py-28">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            id="gallery-title"
            eyebrow="The URAAN ’26 gallery"
            title="Moments That Made History"
            description="A collection of unforgettable moments, proud achievements, joyful expressions and beautiful memories from URAAN ’26."
          />
          <div className="mb-10 flex flex-wrap justify-center gap-2" aria-label="Filter event gallery">
            {filters.map((filter) => (
              <button
                key={filter}
                type="button"
                aria-pressed={activeFilter === filter}
                onClick={() => {
                  setActiveFilter(filter)
                  setSelectedIndex(null)
                }}
                className={`rounded-full border px-4 py-2 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2 motion-reduce:transition-none ${
                  activeFilter === filter
                    ? "border-blue-900 bg-blue-900 text-white"
                    : "border-slate-200 bg-white text-slate-600 hover:border-blue-300 hover:text-blue-800"
                }`}
              >
                {filter}
              </button>
            ))}
          </div>

          <div className="columns-1 gap-4 sm:columns-2 lg:columns-3 xl:columns-4">
            {visiblePhotos.map((photo, index) => (
              <button
                key={photo.src}
                type="button"
                onClick={() => setSelectedIndex(index)}
                aria-label={`View photo: ${photo.caption}`}
                className="group relative mb-4 block w-full break-inside-avoid overflow-hidden rounded-2xl bg-slate-100 text-left focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-400"
              >
                <div className={`relative ${photo.shape === "wide" ? "aspect-[16/10]" : photo.shape === "portrait" ? "aspect-[3/4]" : "aspect-[4/3]"}`}>
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(min-width: 1280px) 25vw, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    quality={70}
                    className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105"
                  />
                  <span className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent opacity-70 motion-safe:transition-opacity motion-safe:group-hover:opacity-100" />
                  <span className="absolute inset-x-0 bottom-0 p-4 text-sm font-semibold text-white">
                    {photo.caption}
                  </span>
                </div>
              </button>
            ))}
          </div>

          <Dialog
            open={selectedIndex !== null}
            onOpenChange={(open) => {
              if (!open) setSelectedIndex(null)
            }}
          >
            <DialogContent className="max-h-[calc(100vh-1.5rem)] w-[calc(100%-1.5rem)] max-w-6xl overflow-y-auto border-slate-800 bg-slate-950 p-3 text-white sm:p-5">
              <DialogTitle className="sr-only">URAAN ’26 event photo</DialogTitle>
              <DialogDescription className="sr-only">
                Use the previous and next buttons to browse event photographs. Press Escape to close.
              </DialogDescription>
              {selectedPhoto && (
                <div>
                  <div className="relative flex h-[min(70vh,760px)] items-center justify-center overflow-hidden rounded-xl bg-black">
                    <Image
                      src={selectedPhoto.src}
                      alt={selectedPhoto.alt}
                      fill
                      sizes="90vw"
                      className="object-contain"
                    />
                    {visiblePhotos.length > 1 && (
                      <>
                        <button
                          type="button"
                          aria-label="Previous photo"
                          onClick={() => moveLightbox(-1)}
                          className="absolute left-3 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-slate-950 shadow-lg transition hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 motion-reduce:transition-none"
                        >
                          <ArrowLeft className="h-5 w-5" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          aria-label="Next photo"
                          onClick={() => moveLightbox(1)}
                          className="absolute right-3 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-slate-950 shadow-lg transition hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 motion-reduce:transition-none"
                        >
                          <ArrowRight className="h-5 w-5" aria-hidden="true" />
                        </button>
                      </>
                    )}
                  </div>
                  <div className="flex items-center justify-between gap-4 px-2 pb-1 pt-4">
                    <p className="text-sm font-medium text-white sm:text-base">{selectedPhoto.caption}</p>
                    <p className="shrink-0 text-xs text-slate-400">
                      {(selectedIndex ?? 0) + 1} / {visiblePhotos.length}
                    </p>
                  </div>
                </div>
              )}
            </DialogContent>
          </Dialog>
        </div>
      </section>

      <section aria-labelledby="closing-title" className="relative isolate overflow-hidden bg-blue-950 py-24 text-white sm:py-32">
        <Image
          src={image("IMG_6192.JPG")}
          alt="Students perform together at URAAN ’26"
          fill
          sizes="100vw"
          quality={70}
          className="-z-20 object-cover object-center"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-blue-950/95 via-blue-950/85 to-blue-950/60" />
        <div className="container relative mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
          <Reveal>
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.24em] text-amber-300">A legacy that keeps taking flight</p>
            <h2 id="closing-title" className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
              25 Years Behind Us.
              <span className="mt-2 block text-amber-200">A Thousand Dreams Ahead.</span>
            </h2>
            <p className="mx-auto mt-7 max-w-3xl text-lg leading-8 text-blue-50/90">
              For 25 years, Noor Educational System has remained committed to
              nurturing minds, building character and empowering generations.
              URAAN ’26 was not just a celebration of our past; it was a
              reflection of the promising future we are building together.
            </p>
            <p className="mt-8 inline-flex items-center gap-3 text-base font-semibold text-amber-200 sm:text-lg">
              <Sparkles className="h-5 w-5" aria-hidden="true" />
              Noor Educational System — Where Dreams Find Their Wings.
            </p>
          </Reveal>
        </div>
      </section>
    </>
  )
}
