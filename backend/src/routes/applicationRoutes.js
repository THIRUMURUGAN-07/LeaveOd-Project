import express from "express";
import {
  createApplication,
  getApplicationStats,
  getApplications,
  getMyApplications,
  reviewByHod,
  reviewByStaff,
} from "../controllers/applicationController.js";
import { authorize, protect } from "../middleware/authMiddleware.js";
import { upload } from "../middleware/uploadMiddleware.js";

const router = express.Router();

router.use(protect);

router.get("/mine", authorize("student"), getMyApplications);
router.get("/stats", authorize("hod"), getApplicationStats);
router.get("/", getApplications);
router.post("/", authorize("student"), upload.single("document"), createApplication);
router.patch("/:id/staff-review", authorize("staff"), reviewByStaff);
router.patch("/:id/hod-review", authorize("hod"), reviewByHod);

export default router;
