const express = require("express");
const upload = require("../config/multerConfig");
const { uploadMaterial, getMaterials, deleteMaterial, getMaterialById, downloadMaterial } = require("../controllers/materialController");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

// Apply auth middleware to all material routes
router.use(authMiddleware);

// Routes
router.post("/upload", upload.single("file"), uploadMaterial);
router.get("/", getMaterials);
router.get("/:id", getMaterialById);
router.get("/:id/download", downloadMaterial);
router.delete("/:id", deleteMaterial);

module.exports = router;
