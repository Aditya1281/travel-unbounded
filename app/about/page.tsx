export default function AboutPage() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      {/* Header */}
      <section className="bg-gray-950 px-6 py-24 text-white">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-bold uppercase tracking-[0.3em] text-amber-400">
            About Travel Unbounded
          </p>

          <h1 className="mt-4 max-w-4xl text-5xl font-bold leading-tight md:text-6xl">
            India&apos;s Most Trusted Experiential Travel Experts
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-gray-300">
            We design trips that blend comfort, culture, and raw nature —
            creating journeys around the people taking them.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-amber-600">
              Our Story
            </p>

            <h2 className="mt-3 text-4xl font-bold">
              Journeys aren&apos;t just destinations.
            </h2>

            <div className="mt-6 space-y-5 text-lg leading-8 text-gray-600">
              <p>
                Travel Unbounded was born from a simple belief — that the best
                journeys aren&apos;t sold from a catalogue. They&apos;re built
                around the people taking them.
              </p>

              <p>
                Headquartered in Bangalore with offices in Kerala and Nairobi,
                we design trips that blend comfort, culture, and raw nature.
                Every destination, resort, and activity we recommend has been
                personally experienced by our team.
              </p>

              <p>
                From spotting the Big Five at dawn in the Masai Mara to
                cruising Ha Long Bay at sunset — we go where real stories are
                written, and we bring you along.
              </p>
            </div>
          </div>

          <div className="overflow-hidden rounded-3xl">
            <img
              src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=85"
              alt="Travel landscape"
              className="h-[500px] w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Offices */}
      <section className="bg-gray-50 px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12">
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-amber-600">
              Find Us
            </p>

            <h2 className="mt-3 text-4xl font-bold">
              Our Office Locations
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-2xl bg-white p-8 shadow-sm">
              <p className="text-sm font-bold text-amber-600">01</p>
              <h3 className="mt-3 text-2xl font-bold">Bengaluru</h3>
              <p className="mt-1 font-medium text-gray-500">
                Headquarters
              </p>
              <p className="mt-5 leading-7 text-gray-600">
                541, 7th Main Rd, HAL 2nd Stage
                <br />
                Indiranagar, Bengaluru – 560008
                <br />
                India
              </p>
            </div>

            <div className="rounded-2xl bg-white p-8 shadow-sm">
              <p className="text-sm font-bold text-amber-600">02</p>
              <h3 className="mt-3 text-2xl font-bold">Kochi</h3>
              <p className="mt-1 font-medium text-gray-500">
                Kerala Office
              </p>
              <p className="mt-5 leading-7 text-gray-600">
                LR Towers, S Janatha Road
                <br />
                Palavivatton, Kochi – 682025
                <br />
                India
              </p>
            </div>

            <div className="rounded-2xl bg-white p-8 shadow-sm">
              <p className="text-sm font-bold text-amber-600">03</p>
              <h3 className="mt-3 text-2xl font-bold">Nairobi</h3>
              <p className="mt-1 font-medium text-gray-500">
                Kenya Office
              </p>
              <p className="mt-5 leading-7 text-gray-600">
                Westpark Towers, Muthithi Road
                <br />
                Nairobi, P.O. Box 6950
                <br />
                Postal Code 00100
                <br />
                Kenya
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="mb-12 max-w-2xl">
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-amber-600">
            Why Choose Us
          </p>

          <h2 className="mt-3 text-4xl font-bold">
            Thoughtful travel, from start to finish.
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {[
            {
              number: "01",
              title: "Personally Vetted",
              description:
                "Our team personally experiences the destinations, resorts and activities we recommend.",
            },
            {
              number: "02",
              title: "Local Guides",
              description:
                "Travel with people who understand the destination and can show you experiences beyond the obvious.",
            },
            {
              number: "03",
              title: "Custom Itineraries",
              description:
                "Every journey can be shaped around your interests, travel style and expectations.",
            },
            {
              number: "04",
              title: "24×7 Support",
              description:
                "Our travel experts are available throughout your journey whenever you need assistance.",
            },
          ].map((item) => (
            <div
              key={item.number}
              className="rounded-2xl border border-gray-200 p-7 transition hover:-translate-y-1 hover:shadow-lg"
            >
              <span className="text-sm font-bold text-amber-600">
                {item.number}
              </span>

              <h3 className="mt-4 text-xl font-bold">{item.title}</h3>

              <p className="mt-3 leading-7 text-gray-600">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-amber-400 px-6 py-16 text-center">
        <h2 className="text-4xl font-bold text-gray-950">
          Ready to create your journey?
        </h2>

        <p className="mx-auto mt-4 max-w-2xl text-gray-800">
          Tell us where you want to go and our travel experts will help you
          plan an experience around you.
        </p>

        <a
          href="/contact"
          className="mt-7 inline-block rounded-full bg-gray-950 px-8 py-4 font-semibold text-white transition hover:bg-gray-800"
        >
          Plan Your Trip →
        </a>
      </section>

      {/* Footer */}
      <footer className="bg-black px-6 py-8 text-center text-sm text-gray-400">
        © 2026 Travel Unbounded. All rights reserved.
      </footer>
    </main>
  );
}