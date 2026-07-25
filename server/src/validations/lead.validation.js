import { z } from "zod";

export const createLeadSchema = z.object({
  name: z.string().min(3, "Name is required"),
  email: z.email("Invalid email"),
  phone: z.string().optional(),
  company: z.string().optional(),
  budget: z.enum([
    "UNDER_25K",
    "FROM_25K_TO_50K",
    "FROM_50K_TO_100K",
    "ABOVE_100K",
  ]),
  message: z.string().min(10, "Message should be at least 10 characters"),
  source: z
    .enum(["WEBSITE", "REFERRAL", "INSTAGRAM", "LINKEDIN"])
    .optional(),
});