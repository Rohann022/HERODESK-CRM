import express from "express";

import {
  createLead,
  getAllLeads,
  updateLeadStatus,
  deleteLead,
  dashboardStats,
} from "../controllers/lead.controller.js";

import { validate } from "../middleware/validate.middleware.js";
import { createLeadSchema } from "../validations/lead.validation.js";
import { protect } from "../middleware/auth.middleware.js";

const router = express.Router();

router.post("/", validate(createLeadSchema), createLead);

router.get("/", protect, getAllLeads);

router.get("/stats", protect, dashboardStats);

router.patch("/:id", protect, updateLeadStatus);

router.delete("/:id", protect, deleteLead);

export default router;