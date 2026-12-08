import express from "express";
import { addQuizResult, updateBookmarks } from "../controllers/userController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.use(protect);
router.put("/bookmarks", updateBookmarks);
router.post("/quiz-results", addQuizResult);

export default router;
