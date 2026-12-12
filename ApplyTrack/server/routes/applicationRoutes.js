import { Router } from "express";
import { body } from "express-validator";
import { protect } from "../middleware/authMiddleware.js";
import {
  getApplications, getApplication, createApplication,
  updateApplication, deleteApplication, getStats
} from "../controllers/applicationController.js";

const router = Router();
router.use(protect);
router.get("/stats", getStats);
router.get("/", getApplications);
router.post("/", [
  body("companyName").trim().notEmpty().withMessage("Company name is required").isLength({ max: 100 }),
  body("role").trim().notEmpty().withMessage("Role is required").isLength({ max: 100 }),
  body("jobType").optional().isIn(["Full-time", "Part-time", "Internship", "Contract", "Other"]),
  body("status").optional().isIn(["Applied", "Shortlisted", "Interview", "Selected", "Rejected"])
], createApplication);
router.get("/:id", getApplication);
router.put("/:id", [
  body("companyName").optional().trim().notEmpty().isLength({ max: 100 }),
  body("role").optional().trim().notEmpty().isLength({ max: 100 }),
  body("jobType").optional().isIn(["Full-time", "Part-time", "Internship", "Contract", "Other"]),
  body("status").optional().isIn(["Applied", "Shortlisted", "Interview", "Selected", "Rejected"])
], updateApplication);
router.delete("/:id", deleteApplication);
export default router;
