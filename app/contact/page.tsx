"use client";

import { FormEvent, useState } from "react";

export default function ContactPage() {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const today = new Date().toISOString().split("T")[0];

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setLoading(true);
    setMessage("");

    const form = event.currentTarget;
    const formData = new FormData(form);

    const data = {
      fullName: formData.get("fullName"),
      countryCode: formData.get("countryCode"),
      phone: formData.get("phone"),
      email: formData.get("email"),
      travelDate: formData.get("travelDate"),
      people: Number(formData.get("people")),
      hotelCategory: formData.get("hotelCategory"),
      children: Number(formData.get("children") || 0),
    };

    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Something went wrong");
      }

      setMessage(
        "Thank you! Our travel expert will contact you within 24 hours."
      );

      form.reset();
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : "Unable to submit enquiry. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-gray-50 text-gray-900">
      {/* Header */}
      <section className="bg-gray-950 px-6 py-24 text-white">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-bold uppercase tracking-[0.3em] text-amber-400">
            Start Your Journey
          </p>

          <h1 className="mt-4 text-5xl font-bold md:text-6xl">
            Plan Your Trip
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-gray-300">
            Tell us about your travel plans and our experts will help create
            an unforgettable journey for you.
          </p>
        </div>
      </section>

      {/* Form */}
      <section className="px-6 py-16">
        <div className="mx-auto max-w-4xl">
          <div className="rounded-3xl bg-white p-7 shadow-xl md:p-10">
            <div className="mb-10">
              <p className="text-sm font-bold uppercase tracking-[0.25em] text-amber-600">
                Travel Enquiry
              </p>

              <h2 className="mt-2 text-3xl font-bold">
                Tell us about your journey
              </h2>

              <p className="mt-3 text-gray-600">
                Fill in your details and we&apos;ll get back to you.
              </p>
            </div>

            {message && (
              <div
                className={`mb-8 rounded-2xl border p-5 ${
                  message.startsWith("Thank")
                    ? "border-green-200 bg-green-50 text-green-800"
                    : "border-red-200 bg-red-50 text-red-800"
                }`}
              >
                {message}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-7">
              {/* Name + Email */}
              <div className="grid gap-6 md:grid-cols-2">
                <div>
                  <label
                    htmlFor="fullName"
                    className="mb-2 block text-sm font-semibold"
                  >
                    Full Name *
                  </label>

                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    required
                    placeholder="Enter your full name"
                    className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none transition focus:border-amber-500 focus:ring-2 focus:ring-amber-100"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block text-sm font-semibold"
                  >
                    Email *
                  </label>

                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none transition focus:border-amber-500 focus:ring-2 focus:ring-amber-100"
                  />
                </div>
              </div>

              {/* Phone */}
              <div>
                <label
                  htmlFor="phone"
                  className="mb-2 block text-sm font-semibold"
                >
                  Contact Number *
                </label>

                <div className="flex gap-3">
                  <select
                    name="countryCode"
                    defaultValue="+91"
                    className="w-28 rounded-xl border border-gray-300 bg-white px-3 py-3 outline-none focus:border-amber-500"
                  >
                    <option value="+91">+91</option>
                    <option value="+1">+1</option>
                    <option value="+44">+44</option>
                    <option value="+61">+61</option>
                    <option value="+65">+65</option>
                    <option value="+971">+971</option>
                  </select>

                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    required
                    pattern="[0-9]{7,15}"
                    placeholder="9876543210"
                    className="flex-1 rounded-xl border border-gray-300 px-4 py-3 outline-none transition focus:border-amber-500 focus:ring-2 focus:ring-amber-100"
                  />
                </div>
              </div>

              {/* Date + People */}
              <div className="grid gap-6 md:grid-cols-2">
                <div>
                  <label
                    htmlFor="travelDate"
                    className="mb-2 block text-sm font-semibold"
                  >
                    Date of Travel *
                  </label>

                  <input
                    id="travelDate"
                    name="travelDate"
                    type="date"
                    required
                    min={today}
                    className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none transition focus:border-amber-500 focus:ring-2 focus:ring-amber-100"
                  />
                </div>

                <div>
                  <label
                    htmlFor="people"
                    className="mb-2 block text-sm font-semibold"
                  >
                    Number of People *
                  </label>

                  <input
                    id="people"
                    name="people"
                    type="number"
                    required
                    min="1"
                    placeholder="2"
                    className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none transition focus:border-amber-500 focus:ring-2 focus:ring-amber-100"
                  />
                </div>
              </div>

              {/* Hotel + Children */}
              <div className="grid gap-6 md:grid-cols-2">
                <div>
                  <label
                    htmlFor="hotelCategory"
                    className="mb-2 block text-sm font-semibold"
                  >
                    Hotel Category *
                  </label>

                  <select
                    id="hotelCategory"
                    name="hotelCategory"
                    required
                    defaultValue=""
                    className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 outline-none focus:border-amber-500"
                  >
                    <option value="" disabled>
                      Select category
                    </option>
                    <option value="Standard">Standard</option>
                    <option value="Deluxe">Deluxe</option>
                    <option value="Luxury">Luxury</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="children"
                    className="mb-2 block text-sm font-semibold"
                  >
                    Number of Children
                  </label>

                  <input
                    id="children"
                    name="children"
                    type="number"
                    min="0"
                    defaultValue="0"
                    className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-100"
                  />
                </div>
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-xl bg-gray-950 px-6 py-4 font-bold text-white transition hover:bg-amber-500 hover:text-gray-950 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? "Submitting..." : "Submit Enquiry →"}
              </button>
            </form>
          </div>
        </div>
      </section>

      <footer className="bg-black px-6 py-8 text-center text-sm text-gray-400">
        © 2026 Travel Unbounded. All rights reserved.
      </footer>
    </main>
  );
}