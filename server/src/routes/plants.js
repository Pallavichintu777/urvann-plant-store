import express from "express";
import Plant from "../models/Plant.js";
import { body, validationResult } from "express-validator";
import multer from "multer";
import streamifier from "streamifier";
import cloudinary from "../cloudinaryConfig.js";

const router = express.Router();
const upload = multer(); // store files in memory

// ========================
// GET /api/plants  (search, filter, pagination, sort)
// ========================
router.get("/", async (req, res) => {
  try {
    const {
      q = "",
      category = "",
      inStock = "",
      page = "1",
      limit = "12",
      sort = ""
    } = req.query;

    const query = {};

    // Search by name or categories
    if (q) {
      const regex = new RegExp(q, "i");
      query.$or = [{ name: regex }, { categories: regex }];
    }

    // Filter by category
    if (category) {
      query.categories = { $in: [new RegExp(`^${category}$`, "i")] };
    }

    // Filter by stock
    if (inStock === "true" || inStock === "false") {
      query.inStock = inStock === "true";
    }

    const pageNum = Math.max(parseInt(page) || 1, 1);
    const limitNum = Math.min(Math.max(parseInt(limit) || 12, 1), 60);
    const skip = (pageNum - 1) * limitNum;

    // Sorting
    let sortObj = {};
    switch (sort) {
      case "price_asc":
        sortObj = { price: 1 };
        break;
      case "price_desc":
        sortObj = { price: -1 };
        break;
      case "name_asc":
        sortObj = { name: 1 };
        break;
      case "name_desc":
        sortObj = { name: -1 };
        break;
      default:
        break;
    }

    // Fetch plants
    const plants = await Plant.find(query)
      .sort(sortObj)
      .skip(skip)
      .limit(limitNum)
      .lean();

    res.json(plants);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// ========================
// POST /api/plants (admin add)
// ========================
router.post(
  "/",
  [
    body("name").isString().trim().isLength({ min: 2 }),
    body("price").isFloat({ min: 0 }),
    body("categories").isArray({ min: 1 }),
    body("categories.*").isString().trim().isLength({ min: 2 }),
    body("inStock").optional().isBoolean(),
    body("imageUrl").optional().isString()
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res
        .status(400)
        .json({ message: "Validation failed", errors: errors.array() });
    }

    try {
      const plant = await Plant.create(req.body);
      res.status(201).json(plant);
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: "Server error" });
    }
  }
);

// ========================
// POST /api/plants/upload (upload image to Cloudinary)
// ========================
router.post("/upload", upload.single("file"), async (req, res) => {
  try {
    const stream = cloudinary.uploader.upload_stream(
      { folder: "plants" },
      (error, result) => {
        if (error) return res.status(500).json({ error: error.message });
        res.json({ imageUrl: result.secure_url }); // ✅ return Cloudinary URL
      }
    );
    streamifier.createReadStream(req.file.buffer).pipe(stream);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
