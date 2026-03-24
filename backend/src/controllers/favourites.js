const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

const getFavourites = async (req, res, next) => {
  try {
    const favourites = await prisma.favourite.findMany({
      where: { userId: req.user.id },
      include: {
        hospital: {
          include: { specialities: { include: { speciality: true } } },
        },
      },
    });
    res.json({ success: true, data: favourites.map((f) => f.hospital) });
  } catch (err) {
    next(err);
  }
};

const addFavourite = async (req, res, next) => {
  try {
    const { hospitalId } = req.body;
    const fav = await prisma.favourite.create({
      data: { userId: req.user.id, hospitalId: parseInt(hospitalId) },
    });
    res.status(201).json({ success: true, data: fav });
  } catch (err) {
    if (err.code === "P2002") {
      return res.status(409).json({ success: false, message: "Already in favourites" });
    }
    next(err);
  }
};

const removeFavourite = async (req, res, next) => {
  try {
    await prisma.favourite.deleteMany({
      where: { userId: req.user.id, hospitalId: parseInt(req.params.hospitalId) },
    });
    res.json({ success: true, message: "Removed from favourites" });
  } catch (err) {
    next(err);
  }
};

module.exports = { getFavourites, addFavourite, removeFavourite };
