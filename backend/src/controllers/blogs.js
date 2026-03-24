const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

const getBlogs = async (req, res, next) => {
  try {
    const { page = "1", limit = "10" } = req.query;
    const pageNum = Math.max(1, parseInt(page));
    const limitNum = Math.min(50, parseInt(limit));
    const skip = (pageNum - 1) * limitNum;

    const [total, blogs] = await Promise.all([
      prisma.blog.count(),
      prisma.blog.findMany({
        skip,
        take: limitNum,
        orderBy: { createdAt: "desc" },
        include: { author: { select: { id: true, name: true } } },
      }),
    ]);

    res.json({
      success: true,
      data: blogs,
      pagination: { total, page: pageNum, limit: limitNum, totalPages: Math.ceil(total / limitNum) },
    });
  } catch (err) {
    next(err);
  }
};

const getBlogById = async (req, res, next) => {
  try {
    const blog = await prisma.blog.findUnique({
      where: { id: parseInt(req.params.id) },
      include: { author: { select: { id: true, name: true } } },
    });
    if (!blog) return res.status(404).json({ success: false, message: "Blog not found" });
    res.json({ success: true, data: blog });
  } catch (err) {
    next(err);
  }
};

const createBlog = async (req, res, next) => {
  try {
    const { title, content, imageUrl } = req.body;
    const blog = await prisma.blog.create({
      data: { title, content, imageUrl, authorId: req.user.id },
      include: { author: { select: { id: true, name: true } } },
    });
    res.status(201).json({ success: true, data: blog });
  } catch (err) {
    next(err);
  }
};

const updateBlog = async (req, res, next) => {
  try {
    const { title, content, imageUrl } = req.body;
    const blog = await prisma.blog.update({
      where: { id: parseInt(req.params.id) },
      data: { ...(title && { title }), ...(content && { content }), ...(imageUrl !== undefined && { imageUrl }) },
    });
    res.json({ success: true, data: blog });
  } catch (err) {
    next(err);
  }
};

const deleteBlog = async (req, res, next) => {
  try {
    await prisma.blog.delete({ where: { id: parseInt(req.params.id) } });
    res.json({ success: true, message: "Blog deleted" });
  } catch (err) {
    next(err);
  }
};

module.exports = { getBlogs, getBlogById, createBlog, updateBlog, deleteBlog };
