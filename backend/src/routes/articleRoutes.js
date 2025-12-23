import express from "express";
import multer from "multer";
import { protect } from "../middleware/authMiddleware.js";
import { checkPermission } from "../middleware/permissionMiddleware.js";
import { 
  createArticle,
  editArticle,
  deleteArticle,
  publishArticle,
  unpublishArticle,
  listArticles,
} from "../controllers/articleController.js";

const router = express.Router();

// ===== Multer Image Upload Setup =====
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/");
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + "-" + file.originalname);
  }
});
const upload = multer({ storage });

// ==================== ROUTES ====================

// View all *published* articles (Viewer allowed)
router.get("/", protect, checkPermission("view_article"), listArticles);

// Create article (Contributor + Manager + SuperAdmin)
router.post(
  "/",
  protect,
  checkPermission("create_article"),
  upload.single("image"),
  createArticle
);

// Edit article (Contributor + Manager + SuperAdmin)
router.put(
  "/:id",
  protect,
  checkPermission("edit_article"),
  editArticle
);

// Delete article (Contributor + Manager + SuperAdmin)
router.delete(
  "/:id",
  protect,
  checkPermission("delete_article"),
  deleteArticle
);

// Publish article (ONLY Manager + SuperAdmin)
router.put(
  "/publish/:id",
  protect,
  checkPermission("publish_article"),
  publishArticle
);

// Unpublish article (ONLY Manager + SuperAdmin)
router.put(
  "/unpublish/:id",
  protect,
  checkPermission("publish_article"),
  unpublishArticle
);

export default router;

