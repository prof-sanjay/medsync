import {
  pgTable,
  uuid,
  text,
  timestamp,
  boolean,
  integer,
  date,
  pgEnum,
} from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";

// ─── Enums ────────────────────────────────────────────────────────────────────

export const userRoleEnum = pgEnum("user_role", ["patient", "donor", "doctor"]);
export const slotStatusEnum = pgEnum("slot_status", ["available", "booked"]);
export const donationTypeEnum = pgEnum("donation_type", ["blood", "organ"]);
export const flowTypeEnum = pgEnum("flow_type", ["seek", "donate"]);
export const donationStatusEnum = pgEnum("donation_status", [
  "pending",
  "matched",
  "completed",
  "cancelled",
]);

// ─── Tables ───────────────────────────────────────────────────────────────────

export const users = pgTable("users", {
  id: uuid("id").defaultRandom().primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  password: text("password").notNull(),
  role: userRoleEnum("role").default("patient").notNull(),
  phone: text("phone"),
  bloodGroup: text("blood_group"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const hospitals = pgTable("hospitals", {
  id: uuid("id").defaultRandom().primaryKey(),
  name: text("name").notNull(),
  address: text("address").notNull(),
  city: text("city").notNull(),
  phone: text("phone"),
  googlePlaceId: text("google_place_id"),
  imageUrl: text("image_url"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const doctors = pgTable("doctors", {
  id: uuid("id").defaultRandom().primaryKey(),
  hospitalId: uuid("hospital_id")
    .notNull()
    .references(() => hospitals.id, { onDelete: "cascade" }),
  name: text("name").notNull(),
  specialty: text("specialty").notNull(),
  qualification: text("qualification").notNull(),
  bio: text("bio"),
  avatarUrl: text("avatar_url"),
  isAvailable: boolean("is_available").default(true).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const appointmentSlots = pgTable("appointment_slots", {
  id: uuid("id").defaultRandom().primaryKey(),
  doctorId: uuid("doctor_id")
    .notNull()
    .references(() => doctors.id, { onDelete: "cascade" }),
  slotDate: date("slot_date").notNull(),
  slotTime: text("slot_time").notNull(),
  status: slotStatusEnum("status").default("available").notNull(),
  bookedByUserId: uuid("booked_by_user_id").references(() => users.id, {
    onDelete: "set null",
  }),
  patientName: text("patient_name"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const donations = pgTable("donations", {
  id: uuid("id").defaultRandom().primaryKey(),
  requesterId: uuid("requester_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  donationType: donationTypeEnum("donation_type").notNull(),
  flowType: flowTypeEnum("flow_type").notNull(),
  onBehalf: boolean("on_behalf").default(false).notNull(),
  beneficiaryName: text("beneficiary_name"),
  beneficiaryBloodGroup: text("beneficiary_blood_group"),
  beneficiaryRelation: text("beneficiary_relation"),
  hospitalId: uuid("hospital_id").references(() => hospitals.id, {
    onDelete: "set null",
  }),
  unitsRequired: integer("units_required"),
  notes: text("notes"),
  status: donationStatusEnum("status").default("pending").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// ─── Relations ────────────────────────────────────────────────────────────────

export const hospitalsRelations = relations(hospitals, ({ many }) => ({
  doctors: many(doctors),
  donations: many(donations),
}));

export const doctorsRelations = relations(doctors, ({ one, many }) => ({
  hospital: one(hospitals, {
    fields: [doctors.hospitalId],
    references: [hospitals.id],
  }),
  slots: many(appointmentSlots),
}));

export const appointmentSlotsRelations = relations(
  appointmentSlots,
  ({ one }) => ({
    doctor: one(doctors, {
      fields: [appointmentSlots.doctorId],
      references: [doctors.id],
    }),
    bookedBy: one(users, {
      fields: [appointmentSlots.bookedByUserId],
      references: [users.id],
    }),
  })
);

export const donationsRelations = relations(donations, ({ one }) => ({
  requester: one(users, {
    fields: [donations.requesterId],
    references: [users.id],
  }),
  hospital: one(hospitals, {
    fields: [donations.hospitalId],
    references: [hospitals.id],
  }),
}));

export const usersRelations = relations(users, ({ many }) => ({
  bookedSlots: many(appointmentSlots),
  donations: many(donations),
}));

// ─── Inferred Types ───────────────────────────────────────────────────────────

export type User = typeof users.$inferSelect;
export type NewUser = typeof users.$inferInsert;
export type Hospital = typeof hospitals.$inferSelect;
export type Doctor = typeof doctors.$inferSelect;
export type AppointmentSlot = typeof appointmentSlots.$inferSelect;
export type Donation = typeof donations.$inferSelect;
