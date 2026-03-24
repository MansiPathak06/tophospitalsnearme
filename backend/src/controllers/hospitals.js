const { PrismaClient } = require("@prisma/client");
const { haversineDistance } = require("../utils/distance");

const prisma = new PrismaClient();

// GET /hospitals  — public, supports filters + pagination
const getHospitals = async (req, res, next) => {
  try {
    const {
      city,
      speciality,
      minRating,
      insurance,
      search,
      lat,
      lng,
      page = "1",
      limit = "10",
      sortBy = "rating",
      order = "desc",
    } = req.query;

    const pageNum = Math.max(1, parseInt(page));
    const limitNum = Math.min(50, Math.max(1, parseInt(limit)));
    const skip = (pageNum - 1) * limitNum;

    const where = {};

    if (city) where.city = { contains: city, mode: "insensitive" };
    if (minRating) where.rating = { gte: parseFloat(minRating) };
    if (insurance) where.insuranceAccepted = { has: insurance };
    if (search) {
      where.OR = [
        { name: { contains: search, mode: "insensitive" } },
        { description: { contains: search, mode: "insensitive" } },
      ];
    }
    if (speciality) {
      where.specialities = {
        some: {
          speciality: { name: { contains: speciality, mode: "insensitive" } },
        },
      };
    }

    const validSortFields = ["rating", "name", "createdAt"];
    const sortField = validSortFields.includes(sortBy) ? sortBy : "rating";

    const [total, hospitals] = await Promise.all([
      prisma.hospital.count({ where }),
      prisma.hospital.findMany({
        where,
        skip,
        take: limitNum,
        orderBy: { [sortField]: order === "asc" ? "asc" : "desc" },
        include: {
          specialities: { include: { speciality: true } },
          _count: { select: { reviews: true, doctors: true } },
        },
      }),
    ]);

    // Attach distance if user coordinates provided
    let results = hospitals;
    if (lat && lng) {
      const userLat = parseFloat(lat);
      const userLng = parseFloat(lng);
      results = hospitals
        .map((h) => ({
          ...h,
          distanceKm:
            h.latitude && h.longitude
              ? haversineDistance(userLat, userLng, h.latitude, h.longitude)
              : null,
        }))
        .sort((a, b) => (a.distanceKm ?? Infinity) - (b.distanceKm ?? Infinity));
    }

    res.json({
      success: true,
      data: results,
      pagination: {
        total,
        page: pageNum,
        limit: limitNum,
        totalPages: Math.ceil(total / limitNum),
      },
    });
  } catch (err) {
    next(err);
  }
};

// GET /hospitals/:id
const getHospitalById = async (req, res, next) => {
  try {
    const hospital = await prisma.hospital.findUnique({
      where: { id: parseInt(req.params.id) },
      include: {
        specialities: { include: { speciality: true } },
        doctors: true,
        reviews: {
          include: { user: { select: { id: true, name: true } } },
          orderBy: { createdAt: "desc" },
        },
        gallery: true,
      },
    });

    if (!hospital) {
      return res
        .status(404)
        .json({ success: false, message: "Hospital not found" });
    }

    res.json({ success: true, data: hospital });
  } catch (err) {
    next(err);
  }
};

// POST /hospitals
const createHospital = async (req, res, next) => {
  try {
    const {
      name, address, city, latitude, longitude,
      openingTime, closingTime, description, verified,
      tags, insuranceAccepted, phone, website, specialityIds,
    } = req.body;

    const hospital = await prisma.hospital.create({
      data: {
        name, address, city,
        latitude: latitude ? parseFloat(latitude) : null,
        longitude: longitude ? parseFloat(longitude) : null,
        openingTime, closingTime,
        description, verified: !!verified,
        tags: tags || [],
        insuranceAccepted: insuranceAccepted || [],
        phone, website,
        createdById: req.user.id,
        specialities: specialityIds?.length
          ? {
              create: specialityIds.map((sid) => ({
                speciality: { connect: { id: parseInt(sid) } },
              })),
            }
          : undefined,
      },
      include: { specialities: { include: { speciality: true } } },
    });

    res.status(201).json({ success: true, data: hospital });
  } catch (err) {
    next(err);
  }
};

// PUT /hospitals/:id  — admin only
const updateHospital = async (req, res, next) => {
  try {
    const id = parseInt(req.params.id);
    const existing = await prisma.hospital.findUnique({ where: { id } });
    if (!existing) {
      return res.status(404).json({ success: false, message: "Hospital not found" });
    }

    const {
      name, address, city, latitude, longitude,
      openingTime, closingTime, description, verified,
      tags, insuranceAccepted, phone, website, specialityIds,
    } = req.body;

    // Replace specialities if provided
    if (specialityIds) {
      await prisma.hospitalSpeciality.deleteMany({ where: { hospitalId: id } });
    }

    const hospital = await prisma.hospital.update({
      where: { id },
      data: {
        ...(name && { name }),
        ...(address && { address }),
        ...(city && { city }),
        ...(latitude !== undefined && { latitude: parseFloat(latitude) }),
        ...(longitude !== undefined && { longitude: parseFloat(longitude) }),
        ...(openingTime && { openingTime }),
        ...(closingTime && { closingTime }),
        ...(description !== undefined && { description }),
        ...(verified !== undefined && { verified: !!verified }),
        ...(tags && { tags }),
        ...(insuranceAccepted && { insuranceAccepted }),
        ...(phone !== undefined && { phone }),
        ...(website !== undefined && { website }),
        ...(specialityIds && {
          specialities: {
            create: specialityIds.map((sid) => ({
              speciality: { connect: { id: parseInt(sid) } },
            })),
          },
        }),
      },
      include: { specialities: { include: { speciality: true } } },
    });

    res.json({ success: true, data: hospital });
  } catch (err) {
    next(err);
  }
};

// DELETE /hospitals/:id  — admin only
const deleteHospital = async (req, res, next) => {
  try {
    const id = parseInt(req.params.id);
    await prisma.hospital.delete({ where: { id } });
    res.json({ success: true, message: "Hospital deleted" });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  getHospitals,
  getHospitalById,
  createHospital,
  updateHospital,
  deleteHospital,
};
