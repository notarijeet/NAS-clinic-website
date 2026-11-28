import bcrypt from "bcryptjs";
import mongoose from "mongoose";
import { connectDatabase } from "../config/db";
import { AdminModel } from "../modules/auth/admin.model";

async function seedAdmin() {
  const name = process.env.ADMIN_SEED_NAME?.trim();
  const email = process.env.ADMIN_SEED_EMAIL?.trim().toLowerCase();
  const password = process.env.ADMIN_SEED_PASSWORD;

  if (!name || !email || !password || password.length < 10) {
    console.error(
      "Missing or invalid seed env vars. Set ADMIN_SEED_NAME, ADMIN_SEED_EMAIL, and ADMIN_SEED_PASSWORD (min 10 chars)."
    );
    process.exit(1);
  }

  const connected = await connectDatabase();
  if (!connected) {
    console.error("Could not connect to MongoDB. Check MONGODB_URI.");
    process.exit(1);
  }

  const passwordHash = await bcrypt.hash(password, 12);

  await AdminModel.findOneAndUpdate(
    { email },
    {
      name,
      email,
      passwordHash,
      role: "super_admin",
      isActive: true,
    },
    { upsert: true, new: true }
  );

  console.info(`[seed] Super admin ready for ${email}`);
  await mongoose.disconnect();
}

seedAdmin().catch((error) => {
  console.error("[seed] Failed:", error);
  process.exit(1);
});
