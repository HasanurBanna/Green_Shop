import type { Request } from "express";
import { JwtPayloadData } from "../utils/jwtHelpers";


export interface AuthRequest extends Request {
  user?: JwtPayloadData;
}