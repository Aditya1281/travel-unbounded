import type { Metadata } from "next";
import { destinations } from "@/data/destinations";

export const metadata: Metadata = {
  title: "Travel Unbounded | Experiential Travel Experts",
  description:
    "Discover thoughtfully designed India and international journeys with Travel Unbounded. Explore Kerala, Ladakh, Kenya, Vietnam, Sri Lanka and more.",
};

import { destinations } from "@/data/destinations";



export default function Home() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      {/* Navbar */}
      <nav className="absolute left-0 right-0 top-0 z-20">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6">
          <div className="text-2xl font-bold tracking-tight text-white">
            TRAVEL<span className="text-amber-400">∞</span>
            <span className="block text-xs tracking-[0.3em]">
              UNBOUNDED
            </span>
          </div>

          <div className="hidden items-center gap-8 text-sm font-medium text-white md:flex">
            <a href="/" className="hover:text-amber-300">
              Home
            </a>

            <a href="/about" className="hover:text-amber-300">
              About
            </a>

            <a href="/contact" className="hover:text-amber-300">
              Contact
            </a>
          </div>

          <a
            href="/contact"
            className="rounded-full bg-white px-5 py-3 text-sm font-semibold text-gray-900 transition hover:bg-amber-400"
          >
            Plan Your Trip
          </a>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative flex min-h-[700px] items-center overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=2000&q=85"
          alt="Travel landscape"
          className="absolute inset-0 h-full w-full object-cover"
        />

        <div className="absolute inset-0 bg-black/45" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pt-24">
          <div className="max-w-3xl text-white">
            <p className="mb-5 text-sm font-semibold uppercase tracking-[0.3em] text-amber-300">
              Travel beyond ordinary
            </p>

            <h1 className="text-5xl font-bold leading-tight md:text-7xl">
              India&apos;s Most Trusted Experiential Travel Experts
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-gray-200">
              We design meaningful journeys around people, places and
              experiences — from the Himalayas to the wild landscapes of
              Africa.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="/contact"
                className="rounded-full bg-amber-400 px-7 py-4 font-semibold text-gray-950 transition hover:bg-amber-300"
              >
                Plan Your Trip →
              </a>

              <a
                href="#destinations"
                className="rounded-full border border-white/50 bg-white/10 px-7 py-4 font-semibold text-white backdrop-blur-sm transition hover:bg-white/20"
              >
                Explore Destinations
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Intro */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-amber-600">
            Travel Unbounded
          </p>

          <h2 className="mt-3 text-4xl font-bold md:text-5xl">
            Journeys built around you.
          </h2>

          <p className="mt-5 text-lg leading-8 text-gray-600">
            The best journeys aren&apos;t sold from a catalogue. They&apos;re
            built around the people taking them.
          </p>
        </div>
      </section>

      {/* Destinations */}
      <section id="destinations" className="bg-gray-50 px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.25em] text-amber-600">
                Explore
              </p>

              <h2 className="mt-2 text-4xl font-bold">
                Popular Destinations
              </h2>
            </div>

            <p className="max-w-md text-gray-600">
              Discover carefully selected destinations for unforgettable
              experiences.
            </p>
          </div>

          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {destinations.map((destination) => (
              <article
                key={destination.name}
                className="group overflow-hidden rounded-2xl bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={destination.image}
                    alt={destination.name}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />

                  <div className="absolute left-4 top-4 rounded-full bg-white/90 px-4 py-2 text-sm font-semibold">
                    {destination.name}
                  </div>
                </div>

                <div className="p-6">
                  <p className="min-h-14 text-gray-600">
                    {destination.description}
                  </p>

                  <div className="mt-6 flex items-center justify-between">
                    <div>
                      <p className="text-xs text-gray-500">
                        Starting from
                      </p>

                      <p className="text-xl font-bold">
                        {destination.price}
                      </p>
                    </div>

                    <a
                      href="/contact"
                      className="rounded-full bg-gray-900 px-5 py-3 text-sm font-semibold text-white hover:bg-amber-500 hover:text-gray-950"
                    >
                      Enquire
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="mb-12 text-center">
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-amber-600">
            Why Travel Unbounded
          </p>

          <h2 className="mt-3 text-4xl font-bold">
            Travel with confidence.
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-4">
          {[
            [
              "01",
              "Personally Vetted",
              "Every experience is carefully selected.",
            ],
            [
              "02",
              "Local Guides",
              "Meet people who know each destination deeply.",
            ],
            [
              "03",
              "Custom Itineraries",
              "Trips designed around your interests.",
            ],
            [
              "04",
              "24×7 Support",
              "Our team is there whenever you need us.",
            ],
          ].map(([number, title, description]) => (
            <div
              key={number}
              className="rounded-2xl border border-gray-200 p-7"
            >
              <span className="text-sm font-bold text-amber-600">
                {number}
              </span>

              <h3 className="mt-4 text-xl font-bold">
                {title}
              </h3>

              <p className="mt-3 leading-7 text-gray-600">
                {description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gray-950 px-6 py-20 text-center text-white">
        <h2 className="text-4xl font-bold md:text-5xl">
          Ready to plan your next adventure?
        </h2>

        <p className="mx-auto mt-5 max-w-2xl text-gray-400">
          Tell us where you want to go. We&apos;ll help turn your idea into a
          journey worth remembering.
        </p>

        <a
          href="/contact"
          className="mt-8 inline-block rounded-full bg-amber-400 px-8 py-4 font-bold text-gray-950 hover:bg-amber-300"
        >
          Start Planning →
        </a>
      </section>

      {/* Footer */}
      <footer className="bg-black px-6 py-12 text-gray-300">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-10 md:grid-cols-3">
            {/* Brand */}
            <div>
              <h3 className="text-xl font-bold text-white">
                TRAVEL∞ UNBOUNDED
              </h3>

              <p className="mt-3 max-w-sm text-sm leading-6 text-gray-400">
                Experiential journeys, thoughtfully designed around people,
                places and unforgettable experiences.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-lg font-semibold text-white">
                Quick Links
              </h4>

              <div className="mt-4 flex flex-col gap-3 text-sm">
                <a
                  href="/"
                  className="transition hover:text-amber-400"
                >
                  Home
                </a>

                <a
                  href="/about"
                  className="transition hover:text-amber-400"
                >
                  About
                </a>

                <a
                  href="/contact"
                  className="transition hover:text-amber-400"
                >
                  Contact
                </a>
              </div>
            </div>

            {/* Contact */}
            <div>
              <h4 className="text-lg font-semibold text-white">
                Contact Us
              </h4>

              <div className="mt-4 space-y-3 text-sm text-gray-400">
                <p>📍 Bangalore, India</p>

                <p>
                  📞{" "}
                  <a
                    href="tel:+919876543210"
                    className="hover:text-amber-400"
                  >
                    +91 98765 43210
                  </a>
                </p>

                <p>
                  ✉️{" "}
                  <a
                    href="mailto:hello@travelunbounded.com"
                    className="hover:text-amber-400"
                  >
                    hello@travelunbounded.com
                  </a>
                </p>
              </div>
            </div>
          </div>

          {/* Bottom */}
          <div className="mt-10 border-t border-gray-800 pt-6 text-center text-sm text-gray-500">
            © 2026 Travel Unbounded. All rights reserved.
          </div>
        </div>
      </footer>
    </main>
  );
}