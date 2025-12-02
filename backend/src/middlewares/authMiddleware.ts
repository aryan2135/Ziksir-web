import type { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import {env} from "../config/env";
import { User } from "../models/user.model";

export const protect = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const bearer = req.headers.authorization?.startsWith("Bearer ")
      ? req.headers.authorization.split(" ")[1]
      : undefined;
    const token = (req as any).cookies?.token || bearer;
    if (!token) return res.status(401).json({ message: "Unauthorized" });

    const decoded = jwt.verify(token, env.JWT_SECRET) as { id: string };
    if (!decoded?.id) return res.status(401).json({ message: "Unauthorized" });

    const user = await User.findById(decoded.id).select("_id role");
    if (!user) return res.status(401).json({ message: "Unauthorized" });

    (req as any).user = { id: String(user._id), role: user.role };
    return next();
  } catch {
    return res.status(401).json({ message: "Unauthorized" });
  }
};

export const authorizeRoles =
  (...roles: string[]) =>
  (req: Request, res: Response, next: NextFunction) => {
    const role = (req as any).user?.role;
    if (!role) return res.status(401).json({ message: "Unauthorized" });
    if (!roles.includes(role)) return res.status(403).json({ message: "Forbidden" });
    return next();
  };
