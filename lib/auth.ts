import "server-only";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { SignJWT, jwtVerify } from "jose";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";

const COOKIE = "kaja_admin_session";
const MAX_AGE_SECONDS = 60 * 60 * 8;

function secret() {
  const value = process.env.AUTH_SECRET;
  if (!value || value.length < 32) {
    throw new Error("AUTH_SECRET is missing or shorter than 32 characters.");
  }
  return new TextEncoder().encode(value);
}

/// Login attempts are stored in the database, not in memory. Each serverless
/// instance has its own memory, so an in-process counter could be sidestepped
/// simply by hitting a different instance.
const WINDOW_MS = 15 * 60 * 1000;
const MAX_ATTEMPTS = 5;

async function tooManyAttempts(username: string) {
  const record = await prisma.loginAttempt.findUnique({ where: { username } });
  if (!record) return false;
  if (Date.now() - record.firstAt.getTime() > WINDOW_MS) {
    await prisma.loginAttempt.delete({ where: { username } }).catch(() => {});
    return false;
  }
  return record.count >= MAX_ATTEMPTS;
}

async function recordFailure(username: string) {
  const record = await prisma.loginAttempt.findUnique({ where: { username } });
  if (!record || Date.now() - record.firstAt.getTime() > WINDOW_MS) {
    await prisma.loginAttempt.upsert({
      where: { username },
      update: { count: 1, firstAt: new Date() },
      create: { username, count: 1 },
    });
    return;
  }
  await prisma.loginAttempt.update({
    where: { username },
    data: { count: { increment: 1 } },
  });
}

async function clearAttempts(username: string) {
  await prisma.loginAttempt.delete({ where: { username } }).catch(() => {});
}

export async function signIn(username: string, password: string) {
  if (await tooManyAttempts(username)) {
    return { error: "Too many attempts. Try again in 15 minutes." };
  }

  const user = await prisma.adminUser.findUnique({ where: { username } });
  // Compare against a dummy hash when the user is missing so that a wrong
  // username and a wrong password take the same amount of time.
  const hash = user?.passwordHash ?? "$2a$12$invalidinvalidinvalidinvalidinvalidinvalidinvalidinvalidin";
  const ok = await bcrypt.compare(password, hash);

  if (!user || !ok) {
    await recordFailure(username);
    return { error: "Incorrect username or password." };
  }

  await clearAttempts(username);
  await prisma.adminUser.update({
    where: { id: user.id },
    data: { lastLoginAt: new Date() },
  });

  const token = await new SignJWT({ sub: user.id, username: user.username })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(`${MAX_AGE_SECONDS}s`)
    .sign(secret());

  (await cookies()).set(COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: MAX_AGE_SECONDS,
  });

  return { ok: true as const };
}

export async function signOut() {
  (await cookies()).delete(COOKIE);
}

export async function getSession() {
  const token = (await cookies()).get(COOKIE)?.value;
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, secret());
    return { id: payload.sub as string, username: payload.username as string };
  } catch {
    return null;
  }
}

/// Guard for every admin page and server action.
export async function requireAdmin() {
  const session = await getSession();
  if (!session) redirect("/admin/login");
  return session;
}

export async function changePassword(current: string, next: string) {
  const session = await requireAdmin();
  const user = await prisma.adminUser.findUnique({ where: { id: session.id } });
  if (!user) return { error: "Account not found." };
  if (!(await bcrypt.compare(current, user.passwordHash))) {
    return { error: "Current password is incorrect." };
  }
  if (next.length < 12) {
    return { error: "New password must be at least 12 characters." };
  }
  await prisma.adminUser.update({
    where: { id: user.id },
    data: { passwordHash: await bcrypt.hash(next, 12) },
  });
  return { ok: true as const };
}
