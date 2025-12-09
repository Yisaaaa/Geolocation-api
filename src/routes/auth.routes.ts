import { Router } from "express";
import { body } from "express-validator";
import { getCurrentUser, login } from "../controllers/auth.controller";
import { authenticateToken } from "../middleware/auth.middleware";

const router = Router();

router.post(
  "/login",
  [
    body("email").isEmail().withMessage("Invalid email address"),
    body("password")
      .isLength({ min: 8 })
      .withMessage("Password must be at least 8 characters long"),
  ],
  login
);

router.get("/me", authenticateToken, getCurrentUser);

export default router;
