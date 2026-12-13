import { AppError } from "../../../errors/AppError";
import prisma from "../../../lib/prisma";
import { comparePassword, hashPassword } from "../../../utils/hashPassword";
import { LoginInput, RegisterInput } from "./auth.validation";
import { jwtHelpers } from "../../../utils/jwtHelpers";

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
    throw new AppError("Invalid email or password", 401);
  }

  const isPsswordMatched = await comparePassword(password, user.password);

  if (!isPsswordMatched) {
    throw new AppError("Invalid email or password", 401);
  }

  const jwtPayload = {
    userId: user.id,
    email: user.email,
    role: user.role,
  };

  const accessToken = jwtHelpers.generateAccessToken(jwtPayload);
  const refreshToken = jwtHelpers.generateRefreshToken(jwtPayload);

  return {
    accessToken,
    refreshToken,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
    },
  };
};

// Refresh Token Controller
const refreshAccessToken = async (data: string | undefined) => {
  const refreshToken = data;
  if (!refreshToken) {
    throw new AppError("Token required", 401);
  }

  const varifiedUser = jwtHelpers.verifyRefreshToken(refreshToken);

  const accessToken = jwtHelpers.generateAccessToken(varifiedUser);

  return accessToken;
};


export const authService = {
  authRegister,
  authLogin,
  refreshAccessToken,
};
