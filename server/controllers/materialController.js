const fs = require("fs");
const path = require("path");
const Material = require("../models/Material");
const { extractText } = require("../services/textExtractor");

// ─── POST /api/materials/upload ──────────────────────────────────────────────
const uploadMaterial = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, message: "No file uploaded." });
    }

    const { originalname, filename, path: filePath, size, mimetype } = req.file;
    const fileType = mimetype === "application/pdf" ? "pdf" : "txt";

    // Extract text from the uploaded file
    const textContent = await extractText(filePath, mimetype);
    const wordCount = textContent.split(/\s+/).filter((word) => word.length > 0).length;

    // Create material record in DB
    const material = await Material.create({
      userId: req.user._id,
      fileName: filename,
      originalName: originalname,
      fileType,
      filePath,
      fileSize: size,
      extractedText: textContent,
      wordCount,
    });

    res.status(201).json({
      success: true,
      message: "File uploaded and processed successfully.",
      material: {
        id: material._id,
        originalName: material.originalName,
        fileType: material.fileType,
        fileSizeFormatted: material.fileSizeFormatted,
        wordCount: material.wordCount,
        uploadedAt: material.uploadedAt,
      },
    });
  } catch (error) {
    console.error("Upload Error:", error);
    // Cleanup the uploaded file if DB creation or extraction fails
    if (req.file && fs.existsSync(req.file.path)) {
      fs.unlinkSync(req.file.path);
    }
    res.status(500).json({ success: false, message: "Server error during file upload." });
  }
};

// ─── GET /api/materials ───────────────────────────────────────────────────────
const getMaterials = async (req, res) => {
  try {
    // Exclude the heavy extractedText field when listing materials
    const materials = await Material.find({ userId: req.user._id })
      .select("-extractedText")
      .sort({ uploadedAt: -1 });

    res.status(200).json({ success: true, materials });
  } catch (error) {
    console.error("Get Materials Error:", error);
    res.status(500).json({ success: false, message: "Failed to fetch materials." });
  }
};

// ─── DELETE /api/materials/:id ────────────────────────────────────────────────
const deleteMaterial = async (req, res) => {
  try {
    const material = await Material.findOne({ _id: req.params.id, userId: req.user._id });
    if (!material) {
      return res.status(404).json({ success: false, message: "Material not found." });
    }

    // Delete file from disk
    if (fs.existsSync(material.filePath)) {
      fs.unlinkSync(material.filePath);
    }

    // Delete from DB
    await material.deleteOne();

    res.status(200).json({ success: true, message: "Material deleted successfully." });
  } catch (error) {
    console.error("Delete Material Error:", error);
    res.status(500).json({ success: false, message: "Failed to delete material." });
  }
};

// ─── GET /api/materials/:id ──────────────────────────────────────────────────
const getMaterialById = async (req, res) => {
  try {
    const material = await Material.findOne({ _id: req.params.id, userId: req.user._id });
    if (!material) {
      return res.status(404).json({ success: false, message: "Material not found." });
    }
    res.status(200).json({ success: true, material });
  } catch (error) {
    console.error("Get Material By ID Error:", error);
    res.status(500).json({ success: false, message: "Failed to fetch material details." });
  }
};

// ─── GET /api/materials/:id/download ─────────────────────────────────────────
const downloadMaterial = async (req, res) => {
  try {
    const material = await Material.findOne({ _id: req.params.id, userId: req.user._id });
    if (!material) {
      return res.status(404).json({ success: false, message: "Material not found." });
    }

    if (!fs.existsSync(material.filePath)) {
      return res.status(404).json({ success: false, message: "File not found on server." });
    }

    res.download(material.filePath, material.originalName);
  } catch (error) {
    console.error("Download Error:", error);
    res.status(500).json({ success: false, message: "Failed to download file." });
  }
};

module.exports = { uploadMaterial, getMaterials, deleteMaterial, getMaterialById, downloadMaterial };
