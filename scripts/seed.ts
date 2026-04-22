import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import * as schema from "../src/lib/db/schema";
import { config } from "dotenv";

config({ path: ".env.local" });

const sql = neon(process.env.DATABASE_URL!);
const db = drizzle(sql, { schema });

const SLOT_TIMES = [
  "09:00 AM",
  "10:00 AM",
  "11:00 AM",
  "02:00 PM",
  "03:00 PM",
  "04:00 PM",
];

function getNextNDates(n: number): string[] {
  const dates: string[] = [];
  const today = new Date();
  for (let i = 0; i < n; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    dates.push(d.toISOString().split("T")[0]);
  }
  return dates;
}

const HOSPITALS = [
  {
    name: "City General Hospital",
    address: "12, MG Road, Bengaluru",
    city: "Bengaluru",
    phone: "+91 80 2222 3333",
    imageUrl: "https://images.unsplash.com/photo-1586773860418-d37222d8fce3?w=800",
  },
  {
    name: "Sunrise Multispecialty Clinic",
    address: "45, Park Street, Chennai",
    city: "Chennai",
    phone: "+91 44 5555 6666",
    imageUrl: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800",
  },
  {
    name: "Apollo Wellness Centre",
    address: "7, Banjara Hills, Hyderabad",
    city: "Hyderabad",
    phone: "+91 40 7777 8888",
    imageUrl: "https://images.unsplash.com/photo-1538108149393-fbbd81895907?w=800",
  },
  {
    name: "Medicore Super Speciality",
    address: "101, Connaught Place, Delhi",
    city: "New Delhi",
    phone: "+91 11 9999 0000",
    imageUrl: "https://images.unsplash.com/photo-1587351021759-3e566b6af7cc?w=800",
  },
];

const DOCTORS_BY_HOSPITAL: Record<
  string,
  Omit<typeof schema.doctors.$inferInsert, "id" | "hospitalId" | "createdAt">[]
> = {
  "City General Hospital": [
    {
      name: "Dr. Arjun Mehta",
      specialty: "Cardiologist",
      qualification: "MBBS, MD (Cardiology), DM",
      bio: "15 years experience in interventional cardiology and heart failure management.",
      avatarUrl: "https://api.dicebear.com/7.x/personas/svg?seed=arjun",
      isAvailable: true,
    },
    {
      name: "Dr. Priya Nair",
      specialty: "Dentist",
      qualification: "BDS, MDS (Orthodontics)",
      bio: "Specializes in cosmetic dentistry, braces, and implants. Gentle approach with anxious patients.",
      avatarUrl: "https://api.dicebear.com/7.x/personas/svg?seed=priya",
      isAvailable: true,
    },
    {
      name: "Dr. Sanjay Kumar",
      specialty: "General Physician",
      qualification: "MBBS, DNB (Family Medicine)",
      bio: "Experienced in managing chronic diseases, preventive care, and acute illness treatment.",
      avatarUrl: "https://api.dicebear.com/7.x/personas/svg?seed=sanjay",
      isAvailable: true,
    },
  ],
  "Sunrise Multispecialty Clinic": [
    {
      name: "Dr. Ananya Sharma",
      specialty: "Dermatologist",
      qualification: "MBBS, MD (Dermatology)",
      bio: "Expert in acne, psoriasis, skin allergies, and cosmetic dermatology procedures.",
      avatarUrl: "https://api.dicebear.com/7.x/personas/svg?seed=ananya",
      isAvailable: true,
    },
    {
      name: "Dr. Rohan Pillai",
      specialty: "Pediatrician",
      qualification: "MBBS, DCH, MD (Pediatrics)",
      bio: "Dedicated to children's health from newborn through adolescence.",
      avatarUrl: "https://api.dicebear.com/7.x/personas/svg?seed=rohan",
      isAvailable: true,
    },
  ],
  "Apollo Wellness Centre": [
    {
      name: "Dr. Kavitha Reddy",
      specialty: "Orthopedic Surgeon",
      qualification: "MBBS, MS (Ortho), Fellowship (Joint Replacement)",
      bio: "Specialist in arthroscopic surgery, joint replacement, and sports injuries.",
      avatarUrl: "https://api.dicebear.com/7.x/personas/svg?seed=kavitha",
      isAvailable: true,
    },
    {
      name: "Dr. Sameer Khan",
      specialty: "Neurologist",
      qualification: "MBBS, MD, DM (Neurology)",
      bio: "Expert in stroke management, epilepsy, migraine, and neurodegenerative diseases.",
      avatarUrl: "https://api.dicebear.com/7.x/personas/svg?seed=sameer",
      isAvailable: true,
    },
    {
      name: "Dr. Deepa Thomas",
      specialty: "Gynecologist",
      qualification: "MBBS, MS (OBG), Fellowship (Laparoscopy)",
      bio: "Comprehensive women's health, obstetrics, laparoscopic procedures, and fertility care.",
      avatarUrl: "https://api.dicebear.com/7.x/personas/svg?seed=deepa",
      isAvailable: true,
    },
  ],
  "Medicore Super Speciality": [
    {
      name: "Dr. Vijay Bhatia",
      specialty: "Pulmonologist",
      qualification: "MBBS, MD (Pulmonary Medicine)",
      bio: "Specialist in asthma, COPD, sleep apnea, and lung infections.",
      avatarUrl: "https://api.dicebear.com/7.x/personas/svg?seed=vijay",
      isAvailable: true,
    },
    {
      name: "Dr. Meena Gupta",
      specialty: "Endocrinologist",
      qualification: "MBBS, MD (General Medicine), DM (Endocrinology)",
      bio: "Expert in diabetes, thyroid disorders, PCOS, and hormone-related conditions.",
      avatarUrl: "https://api.dicebear.com/7.x/personas/svg?seed=meena",
      isAvailable: true,
    },
  ],
};

async function seed() {
  console.log("🌱 Starting MedSync seed...\n");

  // Clear existing seed data
  console.log("🧹 Clearing existing data...");
  await db.delete(schema.appointmentSlots);
  await db.delete(schema.donations);
  await db.delete(schema.doctors);
  await db.delete(schema.hospitals);
  console.log("✅ Cleared.\n");

  const dates = getNextNDates(7);
  let totalSlots = 0;

  for (const hosp of HOSPITALS) {
    console.log(`🏥 Seeding hospital: ${hosp.name}`);
    const [insertedHosp] = await db
      .insert(schema.hospitals)
      .values(hosp)
      .returning();

    const doctorDefs = DOCTORS_BY_HOSPITAL[hosp.name] ?? [];
    for (const docDef of doctorDefs) {
      console.log(`  👨‍⚕️ Adding Dr. ${docDef.name} (${docDef.specialty})`);
      const [insertedDoc] = await db
        .insert(schema.doctors)
        .values({ ...docDef, hospitalId: insertedHosp.id })
        .returning();

      // Generate slots for next 7 days
      const slotsToInsert = dates.flatMap((date) =>
        SLOT_TIMES.map((time) => ({
          doctorId: insertedDoc.id,
          slotDate: date,
          slotTime: time,
          status: "available" as const,
        }))
      );

      await db.insert(schema.appointmentSlots).values(slotsToInsert);
      totalSlots += slotsToInsert.length;
    }
    console.log("");
  }

  console.log(`\n✅ Seed complete!`);
  console.log(`   Hospitals : ${HOSPITALS.length}`);
  console.log(
    `   Doctors   : ${Object.values(DOCTORS_BY_HOSPITAL).flat().length}`
  );
  console.log(`   Slots     : ${totalSlots}`);
}

seed().catch((err) => {
  console.error("❌ Seed failed:", err);
  process.exit(1);
});
