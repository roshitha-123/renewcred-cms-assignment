const express = require("express");
const router = express.Router();

const {
  createPage,
  getPages,
  getPageBySlug,
  updatePage,
  deletePage,
} = require("../controllers/pageController");

const protectRoute = require("../middleware/authMiddleware");

// Protected Routes
router.post("/", protectRoute, createPage);
router.put("/:id", protectRoute, updatePage);
router.delete("/:id", protectRoute, deletePage);

// Public Routes
router.get("/", getPages);
router.get("/:slug", getPageBySlug);

module.exports = router;