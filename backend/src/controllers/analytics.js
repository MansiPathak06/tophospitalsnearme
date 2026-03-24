const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

const getAnalytics = async (req, res, next) => {
  try {
    const [totalHospitals, totalDoctors, totalUsers, totalBlogs, totalReviews, recentHospitals] =
      await Promise.all([
        prisma.hospital.count(),
        prisma.doctor.count(),
        prisma.user.count(),
        prisma.blog.count(),
        prisma.review.count(),
        prisma.hospital.findMany({
          take: 5,
          orderBy: { createdAt: "desc" },
          select: { id: true, name: true, city: true, rating: true, createdAt: true },
        }),
      ]);

    res.json({
      success: true,
      data: {
        totalHospitals,
        totalDoctors,
        totalUsers,
        totalBlogs,
        totalReviews,
        recentHospitals,
      },
    });
  } catch (err) {
    next(err);
  }
};

module.exports = { getAnalytics };
