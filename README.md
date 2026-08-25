# Travel Unbounded

A responsive travel company website built as part of the Travel Unbounded Full Stack Web Developer Assignment (Phase 1).

## Tech Stack

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS
- MongoDB Atlas
- Mongoose
- Next.js App Router
- Next.js API Routes

## Features

### Home Page

- Experiential travel hero section
- India destinations:
  - Kerala
  - Himachal Pradesh
  - Ladakh
  - Andaman
  - Goa
- International destinations:
  - Kenya
  - Vietnam
  - Tanzania
  - Iceland
  - Sri Lanka
- Destination cards with images, descriptions, starting prices and enquiry buttons
- Responsive layout
- Call-to-action sections

### About Page

- Company story
- Office locations:
  - Bengaluru Headquarters
  - Kochi Kerala Office
  - Nairobi Kenya Office
- Why Choose Us section
- Personally vetted experiences
- Local guides
- Custom itineraries
- 24x7 support

### Contact / Enquiry Page

The enquiry form includes:

- Full Name
- Country Code
- Contact Number
- Email
- Date of Travel
- Number of People
- Hotel Category
- Number of Children

The form includes:

- Required field validation
- Email validation
- Phone number validation
- Future travel date validation
- Number of people validation
- Number of children validation
- Loading/submission feedback
- Success message
- Error message

Successful enquiries are stored in MongoDB Atlas.

## Backend

The project uses the following Next.js API route:

```text
POST /api/enquiry

Database

MongoDB Atlas is used for database persistence.

Mongoose is used for database connection and enquiry modeling.

Enquiries are stored in the:

enquiries

collection.

Each enquiry contains:

Full name
Country code
Phone
Email
Travel date
Number of people
Hotel category
Number of children
Created timestamp
Updated timestamp
Environment Variables

Create a .env.local file in the project root:

MONGODB_URI=your_mongodb_connection_string

Do not commit real database credentials to GitHub.

Local Setup

Clone the repository:

git clone YOUR_GITHUB_REPOSITORY_URL

Go to the project directory:

cd travel-unbounded

Install dependencies:

npm install

Create .env.local and add:

MONGODB_URI=your_mongodb_connection_string

Start the development server:

npm run dev

Open the application:

http://localhost:3000
Project Structure
travel-unbounded/
│
├── app/
│   ├── api/
│   │   └── enquiry/
│   │       └── route.ts
│   │
│   ├── about/
│   │   └── page.tsx
│   │
│   ├── contact/
│   │   └── page.tsx
│   │
│   ├── page.tsx
│   ├── layout.tsx
│   └── globals.css
│
├── data/
│   └── destinations.ts
│
├── lib/
│   └── mongodb.ts
│
├── models/
│   └── Enquiry.ts
│
├── public/
│   └── images/
│
├── .env.local
├── package.json
├── tsconfig.json
└── README.md
Destination Data

Destination information is stored locally in:

data/destinations.ts

The destination data includes:

id
name
country
image
description
price
category

The destinations are divided into:

India
International
Validation

The enquiry API performs server-side validation for:

Required fields
Email format
Contact number
Travel date
Number of people
Number of children
Hotel category

Invalid submissions return an appropriate error response.

SEO

Basic SEO metadata has been added to the website pages, including:

Page title
Meta description

This helps improve page identification and search engine visibility.

Responsive Design

The website is designed to work across:

Desktop
Tablet
Mobile

Tailwind CSS responsive utility classes are used throughout the application.

Assumptions
Destination information and pricing are static/dummy data.
Destination images are sourced from free-to-use image resources.
No real inventory system is implemented.
No payment gateway is implemented.
The enquiry form is a lead/enquiry form rather than a real-time booking system.
MongoDB Atlas is used for data persistence.
The project is intended as a Phase 1 assignment implementation.
Future Improvements
Admin dashboard for managing enquiries
Admin authentication
Email notifications after enquiry submission
Individual destination detail pages
Real-time availability
Online payment integration
User authentication
Production-level database security
Enquiry management system
Security

Database credentials and other environment secrets must not be committed to GitHub.

The following file should remain private:

.env.local

Only placeholder environment variables should be included in documentation.

Deployment

The application can be deployed using Vercel or another free hosting platform supporting Next.js.

Before deployment:

Add the production MongoDB connection string to the hosting provider's environment variables.
Do not upload .env.local to GitHub.
Build and deploy the application.
Test all pages on the deployed URL.
Submit a test enquiry.
Verify that the enquiry is stored in MongoDB Atlas.
Assignment Status

The Phase 1 core requirements have been implemented:

Home page
About page
Contact/enquiry page
Destination sections
Destination data
Client-side validation
Server-side validation
Next.js API route
MongoDB Atlas integration
Enquiry persistence
Success and error feedback
Responsive UI
SEO metadata
Author

Travel Unbounded - Full Stack Web Developer Assignment (Phase 1)
