import express from "express";
import { AuthRouter } from "../modules/auth/auth.route";

const router = express.Router();

const moduleRouter = [
  {
    path: "/auth",
    route: AuthRouter,
  },
];

moduleRouter.forEach((r) => router.use(r.path, r.route));
export const AllRouter = router;
