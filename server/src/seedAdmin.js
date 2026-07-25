import prisma from "./config/prisma.js";
import bcrypt from "bcryptjs";

async function main() {
  const password = await bcrypt.hash("admin123", 10);

  await prisma.admin.create({
    data: {
      name: "Admin",
      email: "admin@northstar.com",
      password,
    },
  });

  console.log("Admin Created");
}

main()
  .catch(console.error)
  .finally(async () => {
    await prisma.$disconnect();
  });