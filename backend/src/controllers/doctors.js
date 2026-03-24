const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

const getDoctorsByHospital = async (req, res, next) => {
  try {
    const hospitalId = parseInt(req.params.hospitalId);
    const doctors = await prisma.doctor.findMany({
      where: { hospitalId },
      orderBy: { rating: "desc" },
    });
    res.json({ success: true, data: doctors });
  } catch (err) {
    next(err);
  }
};

const createDoctor = async (req, res, next) => {
  try {
    const {
      name, specialization, qualification, experience,
      rating, consultationFee, availability, photo, hospitalId,
    } = req.body;

    const doctor = await prisma.doctor.create({
      data: {
        name, specialization, qualification,
        experience: parseInt(experience),
        rating: rating ? parseFloat(rating) : 0,
        consultationFee: parseFloat(consultationFee),
        availability, photo,
        hospitalId: parseInt(hospitalId),
      },
    });
    res.status(201).json({ success: true, data: doctor });
  } catch (err) {
    next(err);
  }
};

const updateDoctor = async (req, res, next) => {
  try {
    const id = parseInt(req.params.id);
    const doctor = await prisma.doctor.update({
      where: { id },
      data: req.body,
    });
    res.json({ success: true, data: doctor });
  } catch (err) {
    next(err);
  }
};

const deleteDoctor = async (req, res, next) => {
  try {
    await prisma.doctor.delete({ where: { id: parseInt(req.params.id) } });
    res.json({ success: true, message: "Doctor deleted" });
  } catch (err) {
    next(err);
  }
};

module.exports = { getDoctorsByHospital, createDoctor, updateDoctor, deleteDoctor };
