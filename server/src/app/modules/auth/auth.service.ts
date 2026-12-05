import { date } from "zod";
import { AppError } from "../../../errors/AppError";
import prisma from "../../../lib/prisma";
import { comparePassword, hashPassword } from "../../../utils/hashPassword";
import { LoginInput, RegisterInput } from "./auth.validation";

// CreateUser
const authRegister = async (data: RegisterInput) => {
  const { name, email, password } = data;

  if (!name || !email || password) {
    throw new AppError("All fields are required", 400);
  }

  const user = await prisma.user.findUnique({
    where: {
      email: email,
    },
  });

  if (user) {
    throw new AppError("Email is already registered", 409);
  }

  // PasswordHash
  const hashPass = await hashPassword(password);

  // UserCreate
  const createUser = await prisma.user.create({
    data: {
      name: name,
      email: email,
      password: hashPass,
    },
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      isVerified: true,
      createdAt: true,
    },
  });

  return createUser;
};

// LoginUser
const authLogin = async (date: LoginInput) => {
  const { email, password } = date;

  if (!email || !password) {
    throw new AppError("All fields are required", 400);
  }

  const user = await prisma.user.findUnique({
    where: {
      email: email,
    },
  });

  if (!user) {
    throw new AppError("Unauthorized", 401);
  }

  if (!user) {
    throw new AppError("Your account has been deactivated", 403);
  }

  const isPsswordMatched = await comparePassword(password, user.password);

  if (!isPsswordMatched) {
    throw new AppError("Unauthorized", 401);
  }
};

export const authService = {
  authRegister,
  authLogin,
};
