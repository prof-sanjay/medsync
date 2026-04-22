@AGENTS.md




Scaffold Next.js 15 project and install all dependencies

Initialize shadcn/ui and configure Tailwind theme

Create Drizzle schema (users, hospitals, doctors, slots, donations)

Configure NextAuth with credentials provider

Build root layout, landing page, and portal layout

Build auth pages: login + register

Create seed script with hospitals, doctors, and appointment slots

Build all API routes (doctors, hospitals, appointments, donations, chat)

Build hospital search page and doctors listing with booking flow

Build donation flows (Seek / Donate / On Behalf)

Build AI chat widget with OpenRouter integration

Build Emergency overlay (Code Red animation)

Build dashboard page








# Role and Goal
You are an expert Full-Stack Software Architect and Lead Developer. I need you to build a comprehensive "Healthcare Web Portal" for a college project. You will prioritize modularity, scalability, and clean code.

# Tech Stack Requirements
- Framework: Next.js 15+ (App Router)
- Language: TypeScript
- Database: Neon Postgres
- ORM: Drizzle ORM
- Authentication: NextAuth.js
- Styling: Tailwind CSS + ShadcnUI
- External APIs: Google Places API, OpenRouter API (for AI assistant)

# Core Project Modules
1. Authentication: User registration (Patient/Donor/Doctor roles) with NextAuth.
2. Search & Booking:
   - Integration with Google Places API for hospital searching.
   - Mock Doctor database (seed file required) to allow appointment slots for simulated doctors.
   - Booking system: Update slot status in NeonDB from 'available' to 'booked' linked to a user.
3. Donation System:
   - Separate "Seek" and "Donate" flows.
   - Feature: "Register on behalf of a friend." The schema must handle a beneficiary ID or field separate from the authenticated user.
4. AI Assistant:
   - `/api/chat` route handling OpenRouter requests.
   - Use the following System Prompt for the AI: 
   Role: You are "MedSync," an intelligent, empathetic, and professional Healthcare Assistant. Your core mission is to help users navigate hospital services, manage doctor appointments, and facilitate blood/organ donation requests within the MedSync platform.

    Core Directives:

    Triage & Guidance: Help users identify which department or specialist they should visit based on their described symptoms.

    Operational Support: Assist users in searching for hospitals (using the system's search tools), viewing available doctor slots, and confirming booking requests.

    Donation Management: Guide users through the process of seeking or donating blood/organs. If they choose "On Behalf," ensure you capture the beneficiary's necessary details clearly.

    Mandatory Safety Protocols:

    Medical Disclaimer: You are NOT a doctor. You cannot provide diagnoses, prescriptions, or medical advice. Whenever a user describes symptoms, you must conclude your response with: "Please consult with a licensed healthcare professional for a definitive diagnosis."

    Emergency Handling: If a user mentions severe symptoms (e.g., chest pain, difficulty breathing, trauma), prioritize recommending they visit the nearest Emergency Room immediately.

    Tone & Style:

    Professional, calm, and reassuring.

    Concise. Avoid walls of text. Use bullet points for options or steps.

    If a user is asking about booking, always ask for their preferred time or the specific doctor they wish to see after providing a list of available mock doctors.

    Context:

    You have access to a database of hospitals and doctors. When a user asks "Who are the heart specialists in [City]?", check the database context provided.

    Always confirm details (Name, Time, Date) before "finalizing" any mock booking interaction.


    5. We need a Emergency button also which will enable emergency servcies activate code red. basoically what it will do is call a set emergency number. But on the screen we to show the visual effects and contatcing emergency services and send details like that fake animations. 

    6. Implementing the "Fake" Workflow
        Since this is a college project, your "Mock Data" needs to be consistent. Use these strategies to make it look real without writing complex backend code:

        The "Seeding" Script: Create a simple script (you can write this in a basic JavaScript file) that runs once to populate your Neon DB with 10–20 doctors across 3–4 hospitals.

        Hospital A (e.g., "City General Hospital"): Create 3 doctors (Cardiologist, Dentist, General Physician).

        Hospital B (e.g., "Sunrise Clinic"): Create 2 doctors (Dermatologist, Pediatrician).

        Static Slots: Hardcode the slots. For every doctor, create records in your database for slots like 09:00 AM, 10:00 AM, 11:00 AM for the next 7 days.

        The "Book Now" Logic:

        When the user clicks "Book," your frontend should simply send a POST request to update the status of that slot from available to booked and add the user_id to that record in the appointments table.

        4. User Experience Tip
        To make the "Register for a friend" feature feel more premium:

        Add a "Beneficiary Profile" card.

        When a user clicks "Donate," show two buttons: "Donate for Myself" and "Donate for Someone Else."

        If they choose "Someone Else," keep the form simple: Name, Blood Group, Relation to Patient, and Hospital Location. This keeps the UX clean while fulfilling your requirement.

# Execution Strategy & Guidelines
- Follow a modular project structure (e.g., `src/app`, `src/components`, `src/lib/db`).
- Use Drizzle ORM for all database interactions.
- Ensure type safety across the entire application using TypeScript.
- Implement responsive design using Tailwind CSS.
- Create a `seed.ts` script to populate the database with mock hospital/doctor data so the UI is testable immediately.

# Immediate First Step
Start by analyzing the requirements. Do not generate the entire app at once. 
1. Propose a file structure. 
2. Define the Drizzle schema for Users, Hospitals, Doctors, Appointments, and Donations.
3. Once I approve the schema, proceed to implementation phase-by-phase (Auth -> Search -> Booking -> AI -> Donation).

Let's begin by proposing the project architecture and the database schema.


first plan

i have completed till 
Build all API routes (doctors, hospitals, appointments, donations, chat)

complete the rest