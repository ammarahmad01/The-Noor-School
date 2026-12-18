import type { Metadata } from "next"
import ContactSection from "@/components/contact-section"
import Header from "@/components/header"
import Uraan26EventPage from "@/components/events/uraan-26-event-page"

const pageTitle = "URAAN ’26 – Celebrating 25 Years of Excellence | Noor Educational System"
const pageDescription =
  "Explore URAAN ’26, the 25th anniversary celebration of Noor Educational System, featuring student performances, science exhibitions, creative projects and distinguished guests."

export const metadata: Metadata = {
  metadataBase: new URL("https://www.nooreducationalsystem.com"),
  title: pageTitle,
  description: pageDescription,
  alternates: {
    canonical: "/events/uraan-26",
  },
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    url: "/events/uraan-26",
    type: "website",
    images: [
      {
        url: "/uraan/IMG_6076.JPG",
        alt: "Students performing at Noor Educational System's URAAN ’26 celebration",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description: pageDescription,
    images: ["/uraan/IMG_6076.JPG"],
  },
}

export default function Uraan26Page() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Uraan26EventPage />
      </main>
      <ContactSection />
    </div>
  )
}
