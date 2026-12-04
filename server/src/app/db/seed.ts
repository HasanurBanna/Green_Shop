/* eslint-disable no-console */

import bcrypt from "bcryptjs";

import { UserRole, UserStatus } from "../generated/prisma/enums";
import { env } from "../../config/env";
import prisma from "../../lib/prisma";


async function seedSuperAdmin() {
  const name = env.SUPER_ADMIN_NAME;
  const email = env.SUPER_ADMIN_EMAIL;
  const password = env.SUPER_ADMIN_PASSWORD;

  const hashedPassword = await bcrypt.hash(password, 12);

  const admin = await prisma.user.upsert({
    where: {
      email,
    },

    create: {
      name,
      email,
      password: hashedPassword,
      role: UserRole.SUPER_ADMIN,
      status: UserStatus.ACTIVE,
      isVerified: true,
    },

    update: {
      name,
      role: UserRole.SUPER_ADMIN,
      status: UserStatus.ACTIVE,
      isVerified: true,
    },
  });

  console.log("Super Admin seeded successfully!");

  console.table({
    id: admin.id,
    name: admin.name,
    email: admin.email,
    role: admin.role,
    status: admin.status,
  });
}

async function main() {
  try {
    console.log("Starting Green Shop database seeding...");

    await seedSuperAdmin();

    console.log("Database seeding completed!");
  } catch (error) {
    console.error("Database seeding failed:", error);
    process.exitCode = 1;
  } finally {
    await prisma.$disconnect();
  }
}

main();
