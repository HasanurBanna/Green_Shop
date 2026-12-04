import { RegisterInput } from "./auth.validation";

const authRegister = (data: RegisterInput) => {
  const { name, email, password, phone } = data;
};

export const authService = {
  authRegister,
};
