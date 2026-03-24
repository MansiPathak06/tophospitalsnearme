const { PrismaClient } = require("@prisma/client");
const bcrypt = require("bcryptjs");

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding database...");

  // ─── Users ───────────────────────────────────────────────────────────────
  const adminPassword = await bcrypt.hash("Admin@123", 12);
  const staffPassword = await bcrypt.hash("Staff@123", 12);

  const admin = await prisma.user.upsert({
    where: { email: "admin@tophospitals.com" },
    update: {},
    create: { name: "Super Admin", email: "admin@tophospitals.com", password: adminPassword, role: "admin" },
  });

  const staff = await prisma.user.upsert({
    where: { email: "staff@tophospitals.com" },
    update: {},
    create: { name: "Staff User", email: "staff@tophospitals.com", password: staffPassword, role: "staff" },
  });

  console.log("✅ Users created");

  // ─── Specialities ─────────────────────────────────────────────────────────
  const specialityNames = [
    "Cardiology", "Neurology", "Orthopedics", "Pediatrics",
    "Oncology", "Gynecology", "Dermatology", "General Medicine",
    "ENT", "Ophthalmology",
  ];

  const specialities = await Promise.all(
    specialityNames.map((name) =>
      prisma.speciality.upsert({
        where: { name },
        update: {},
        create: { name },
      })
    )
  );
  console.log("✅ Specialities created");

  // ─── Hospitals ────────────────────────────────────────────────────────────
  const hospitals = [
    {
      name: "Apollo Hospitals",
      address: "21, Greams Lane, Off Greams Road",
      city: "Chennai",
      latitude: 13.0569,
      longitude: 80.2571,
      rating: 4.7,
      openingTime: "08:00",
      closingTime: "22:00",
      description:
        "Apollo Hospitals is the largest private hospital network in Asia, offering world-class healthcare.",
      verified: true,
      tags: ["Best for Heart", "Top Rated", "Multi-Speciality"],
      insuranceAccepted: ["Ayushman Bharat", "Private Insurance"],
      phone: "+91-44-2829-3333",
      website: "https://apollohospitals.com",
      createdById: admin.id,
    },
    {
      name: "Fortis Hospital",
      address: "Sector 62, Phase VIII, Industrial Area",
      city: "Mumbai",
      latitude: 19.076,
      longitude: 72.8777,
      rating: 4.5,
      openingTime: "07:00",
      closingTime: "21:00",
      description:
        "Fortis Healthcare Limited is a leading integrated healthcare delivery service provider in India.",
      verified: true,
      tags: ["Best for Neuro", "NABH Accredited"],
      insuranceAccepted: ["Private Insurance"],
      phone: "+91-22-4444-4444",
      website: "https://fortishealthcare.com",
      createdById: admin.id,
    },
    {
      name: "AIIMS Delhi",
      address: "Ansari Nagar East, New Delhi",
      city: "Delhi",
      latitude: 28.5672,
      longitude: 77.2099,
      rating: 4.9,
      openingTime: "00:00",
      closingTime: "23:59",
      description:
        "All India Institute of Medical Sciences, New Delhi — India's premier medical institution.",
      verified: true,
      tags: ["Government", "Research Centre", "Best Oncology"],
      insuranceAccepted: ["Ayushman Bharat", "Private Insurance"],
      phone: "+91-11-2658-8500",
      website: "https://aiims.edu",
      createdById: admin.id,
    },
  ];

  const createdHospitals = [];
  for (const h of hospitals) {
    const hospital = await prisma.hospital.create({ data: h });
    createdHospitals.push(hospital);
  }
  console.log("✅ Hospitals created");

  // Link specialities to hospitals
  await prisma.hospitalSpeciality.createMany({
    data: [
      { hospitalId: createdHospitals[0].id, specialityId: specialities[0].id }, // Apollo - Cardiology
      { hospitalId: createdHospitals[0].id, specialityId: specialities[2].id }, // Apollo - Ortho
      { hospitalId: createdHospitals[1].id, specialityId: specialities[1].id }, // Fortis - Neuro
      { hospitalId: createdHospitals[1].id, specialityId: specialities[3].id }, // Fortis - Pediatrics
      { hospitalId: createdHospitals[2].id, specialityId: specialities[4].id }, // AIIMS - Oncology
      { hospitalId: createdHospitals[2].id, specialityId: specialities[7].id }, // AIIMS - General
    ],
    skipDuplicates: true,
  });
  console.log("✅ Hospital specialities linked");

  // ─── Doctors ──────────────────────────────────────────────────────────────
  await prisma.doctor.createMany({
    data: [
      {
        name: "Dr. Priya Sharma",
        specialization: "Cardiology",
        qualification: "MBBS, MD, DM (Cardiology)",
        experience: 15,
        rating: 4.8,
        consultationFee: 1500,
        availability: "Mon-Sat 10AM-4PM",
        hospitalId: createdHospitals[0].id,
      },
      {
        name: "Dr. Rahul Mehta",
        specialization: "Neurology",
        qualification: "MBBS, MD, DM (Neurology)",
        experience: 12,
        rating: 4.6,
        consultationFee: 1200,
        availability: "Mon-Fri 9AM-3PM",
        hospitalId: createdHospitals[1].id,
      },
      {
        name: "Dr. Anjali Gupta",
        specialization: "Oncology",
        qualification: "MBBS, MD, DNB (Oncology)",
        experience: 20,
        rating: 4.9,
        consultationFee: 2000,
        availability: "Tue-Sat 11AM-5PM",
        hospitalId: createdHospitals[2].id,
      },
    ],
    skipDuplicates: true,
  });
  console.log("✅ Doctors created");

  // ─── Blogs ────────────────────────────────────────────────────────────────
  await prisma.blog.createMany({
    data: [
      {
        title: "5 Signs You Should Visit a Cardiologist",
        content:
          "Heart disease is the leading cause of death worldwide. Early detection is key. Here are five warning signs...",
        imageUrl: "https://source.unsplash.com/featured/?heart,health",
        authorId: admin.id,
      },
      {
        title: "How to Choose the Right Hospital for Your Needs",
        content:
          "Choosing the right hospital can be overwhelming. Consider specialisation, distance, ratings, and insurance...",
        imageUrl: "https://source.unsplash.com/featured/?hospital",
        authorId: admin.id,
      },
    ],
    skipDuplicates: true,
  });
  console.log("✅ Blogs created");

  console.log("\n🎉 Database seeded successfully!\n");
  console.log("🔑 Admin credentials:  admin@tophospitals.com / Admin@123");
  console.log("🔑 Staff credentials:  staff@tophospitals.com / Staff@123");
}

main()
  .catch((e) => {
    console.error("❌ Seed failed:", e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
