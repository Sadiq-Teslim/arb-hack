import bcrypt from "bcryptjs";
import "dotenv/config";
import { PrismaClient, Role } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const adminEmail = process.env.ADMIN_EMAIL || "admin@dangote.local";
  const adminPassword = process.env.ADMIN_PASSWORD || "password123";

  await prisma.user.upsert({
    where: { email: adminEmail },
    update: {},
    create: {
      name: "Dangote Admin",
      email: adminEmail,
      passwordHash: await bcrypt.hash(adminPassword, 10),
      role: Role.ADMIN
    }
  });

  const supplier = await prisma.user.upsert({
    where: { email: "supplier@example.com" },
    update: {},
    create: {
      name: "Amina Waste Co.",
      email: "supplier@example.com",
      phone: "08030000000",
      passwordHash: await bcrypt.hash("password123", 10),
      role: Role.SUPPLIER,
      profile: {
        create: {
          supplierType: "RECYCLER",
          businessName: "Amina Waste Co.",
          address: "Km 12 Industrial Road",
          city: "Abeokuta",
          state: "Ogun"
        }
      }
    }
  });

  const existing = await prisma.wasteListing.findFirst({
    where: { supplierId: supplier.id, wasteType: "Palm kernel shells" }
  });

  if (existing) {
    await prisma.aiVerification.updateMany({
      where: { listingId: existing.id },
      data: {
        detectedWasteType: "Biomass/agro residue",
        matchesClaimedType: true,
        contaminationNotes: "No obvious contamination visible from the supplied material evidence.",
        confidenceScore: 86,
        summary: "Suitable for sourcing review. Confirm moisture and ash content during physical inspection.",
        rawResponse: { seeded: true }
      }
    });
  } else {
    await prisma.wasteListing.create({
      data: {
        supplierId: supplier.id,
        wasteType: "Palm kernel shells",
        category: "AGRO_WASTE",
        quantity: 18,
        unit: "tonnes",
        locationAddress: "Abeokuta aggregation yard",
        city: "Abeokuta",
        state: "Ogun",
        expectedPrice: 420000,
        notes: "Dry stockpile available for pickup this week.",
        status: "AI_REVIEWED",
        aiVerification: {
          create: {
            detectedWasteType: "Biomass/agro residue",
            matchesClaimedType: true,
            contaminationNotes: "No obvious contamination visible from the supplied material evidence.",
            confidenceScore: 86,
            summary: "Suitable for sourcing review. Confirm moisture and ash content during physical inspection.",
            rawResponse: { seeded: true }
          }
        }
      }
    });
  }
}

main()
  .then(async () => prisma.$disconnect())
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
