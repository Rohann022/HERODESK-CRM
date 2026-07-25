import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import dotenv from "dotenv";
import prisma from "./config/prisma.js";
import leadRoutes from "./routes/lead.routes.js";
import authRoutes from "./routes/auth.routes.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());
app.use(cookieParser());

app.use("/api/leads", leadRoutes);
app.use("/api/auth", authRoutes);

app.get("/", async (req, res) => {
  try {
    await prisma.$connect();

    res.json({
      success: true,
      message: "HeroDesk CRM API Running",
      database: "Connected ",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      database: "Disconnected",
    });
  }
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
