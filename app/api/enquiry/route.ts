import dns from "dns";
import { NextResponse } from "next/server";

import { connectDB } from "@/lib/mongodb";
import Enquiry from "@/models/Enquiry";

// Fix Node.js DNS SRV resolution for MongoDB Atlas
dns.setServers(["8.8.8.8", "1.1.1.1"]);

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const {
      fullName,
      countryCode,
      phone,
      email,
      travelDate,
      people,
      hotelCategory,
      children,
    } = body;

    // Server-side validation
    if (
      !fullName ||
      !countryCode ||
      !phone ||
      !email ||
      !travelDate ||
      !hotelCategory
    ) {
      return NextResponse.json(
        { message: "Please fill all required fields." },
        { status: 400 }
      );
    }

    if (Number(people) < 1) {
      return NextResponse.json(
        { message: "Number of people must be at least 1." },
        { status: 400 }
      );
    }

    if (Number(children) < 0) {
      return NextResponse.json(
        { message: "Number of children cannot be negative." },
        { status: 400 }
      );
    }

    if (!/^[0-9]{7,15}$/.test(String(phone))) {
      return NextResponse.json(
        { message: "Please enter a valid contact number." },
        { status: 400 }
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email))) {
      return NextResponse.json(
        { message: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    const selectedDate = new Date(travelDate);

    if (Number.isNaN(selectedDate.getTime())) {
      return NextResponse.json(
        { message: "Please enter a valid travel date." },
        { status: 400 }
      );
    }

    const today = new Date();

    today.setHours(0, 0, 0, 0);
    selectedDate.setHours(0, 0, 0, 0);

    if (selectedDate < today) {
      return NextResponse.json(
        { message: "Travel date must be today or a future date." },
        { status: 400 }
      );
    }

    // Connect to MongoDB
    await connectDB();

    // Save enquiry
    const enquiry = await Enquiry.create({
      fullName: String(fullName).trim(),
      countryCode: String(countryCode),
      phone: String(phone).trim(),
      email: String(email).trim().toLowerCase(),
      travelDate: selectedDate,
      people: Number(people),
      hotelCategory: String(hotelCategory),
      children: Number(children || 0),
    });

    return NextResponse.json(
      {
        success: true,
        message: "Enquiry submitted successfully.",
        enquiryId: enquiry._id,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Enquiry API error:", error);

    return NextResponse.json(
      {
        message: "Unable to submit enquiry. Please try again later.",
      },
      { status: 500 }
    );
  }
}