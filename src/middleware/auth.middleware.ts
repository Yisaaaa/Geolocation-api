import type { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

export const authenticateToken = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const authheader = req.headers["authorization"];
    const token = authheader && authheader.split(" ")[1];

    if (!token) {
      return res.status(401).json({ message: "No token provided" });
    }

    jwt.verify(
      token,
      process.env.JWT_SECRET || "fallback-secret",
      (err, user) => {
        if (err) {
          return res.status(403).json({ message: "Invalid token" });
        }
        (req as any).user = user;
        next();
      }
    );
  } catch (error) {
    console.error("Authentication error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};
