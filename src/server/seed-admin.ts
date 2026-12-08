import { isUniqueConstraintError, prisma } from "@plinth/db";
import { createAuth } from "./auth";

const email = process.env.ADMIN_EMAIL ?? process.argv[2];
const password = process.env.ADMIN_PASSWORD ?? process.argv[3];
const name = process.env.ADMIN_NAME ?? process.argv[4] ?? "Admin";

if (!email || !password) {
  console.error("ADMIN_EMAIL and ADMIN_PASSWORD are required");
  process.exit(1);
}

if (password.length < 8) {
  console.error("Password must be at least 8 characters");
  process.exit(1);
}

const seedAuth = createAuth({ disableSignUp: false });

try {
  const existing = await prisma.user.findUnique({ where: { email } });

  if (existing) {
    if (existing.role !== "admin") {
      await prisma.user.update({
        where: { email },
        data: { role: "admin" },
      });
    }

    console.log(`Admin already exists: ${email}`);
  } else {
    const result = await seedAuth.api.signUpEmail({
      body: { email, password, name },
    });

    await prisma.user.update({
      where: { email },
      data: { role: "admin" },
    });

    console.log(`Admin created: ${result.user.email}`);
  }
} catch (error) {
  if (isUniqueConstraintError(error)) {
    console.log(`Admin already exists: ${email}`);
  } else {
    console.error("Failed to create admin:", error);
    process.exitCode = 1;
  }
} finally {
  await prisma.$disconnect();
}
