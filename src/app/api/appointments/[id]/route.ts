import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth/config";
import { db } from "@/lib/db";
import { appointmentSlots } from "@/lib/db/schema";
import { eq, and } from "drizzle-orm";

// PATCH /api/appointments/[id] — book a slot
export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await auth();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;

  // Ensure slot is still available
  const [slot] = await db
    .select()
    .from(appointmentSlots)
    .where(
      and(eq(appointmentSlots.id, id), eq(appointmentSlots.status, "available"))
    )
    .limit(1);

  if (!slot) {
    return NextResponse.json(
      { error: "Slot not available." },
      { status: 409 }
    );
  }

  const [updated] = await db
    .update(appointmentSlots)
    .set({
      status: "booked",
      bookedByUserId: session.user.id,
      patientName: session.user.name,
    })
    .where(eq(appointmentSlots.id, id))
    .returning();

  return NextResponse.json(updated);
}
