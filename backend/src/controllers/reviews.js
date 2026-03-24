const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

const getReviews = async (req, res, next) => {
  try {
    const hospitalId = parseInt(req.params.hospitalId);
    const { page = "1", limit = "10" } = req.query;
    const pageNum = Math.max(1, parseInt(page));
    const limitNum = parseInt(limit);
    const skip = (pageNum - 1) * limitNum;

    const [total, reviews] = await Promise.all([
      prisma.review.count({ where: { hospitalId } }),
      prisma.review.findMany({
        where: { hospitalId },
        skip,
        take: limitNum,
        orderBy: { createdAt: "desc" },
        include: { user: { select: { id: true, name: true } } },
      }),
    ]);

    // Calculate average rating
    const agg = await prisma.review.aggregate({
      where: { hospitalId },
      _avg: { rating: true },
    });

    res.json({
      success: true,
      data: reviews,
      averageRating: agg._avg.rating ?? 0,
      pagination: { total, page: pageNum, limit: limitNum, totalPages: Math.ceil(total / limitNum) },
    });
  } catch (err) {
    next(err);
  }
};

const addReview = async (req, res, next) => {
  try {
    const { hospitalId, rating, comment } = req.body;

    if (!rating || rating < 1 || rating > 5) {
      return res.status(400).json({ success: false, message: "Rating must be between 1 and 5" });
    }

    // One review per user per hospital
    const existing = await prisma.review.findFirst({
      where: { userId: req.user.id, hospitalId: parseInt(hospitalId) },
    });
    if (existing) {
      return res.status(409).json({ success: false, message: "You have already reviewed this hospital" });
    }

    const review = await prisma.review.create({
      data: {
        rating: parseInt(rating),
        comment,
        userId: req.user.id,
        hospitalId: parseInt(hospitalId),
      },
      include: { user: { select: { id: true, name: true } } },
    });

    // Update hospital average rating
    const agg = await prisma.review.aggregate({
      where: { hospitalId: parseInt(hospitalId) },
      _avg: { rating: true },
    });
    await prisma.hospital.update({
      where: { id: parseInt(hospitalId) },
      data: { rating: parseFloat(agg._avg.rating?.toFixed(1) ?? "0") },
    });

    res.status(201).json({ success: true, data: review });
  } catch (err) {
    next(err);
  }
};

module.exports = { getReviews, addReview };
