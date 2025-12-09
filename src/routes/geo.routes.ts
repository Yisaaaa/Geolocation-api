import { Router } from "express";
import { authenticateToken } from "../middleware/auth.middleware";
import {
  deleteMultipleSearchHistory,
  deleteSearchHistory,
  getGeoInfo,
  getSearchHistory,
} from "../controllers/geo.controller";
import { body } from "express-validator";

const router = Router();

router.get("/geo/:ip", authenticateToken, getGeoInfo);
router.get("/history", authenticateToken, getSearchHistory);
router.delete("/history/:id", authenticateToken, deleteSearchHistory);
router.delete(
  "/history",
  [
    body("ids")
      .isArray({ min: 1 })
      .withMessage("ids must be a non-empty array"),
  ],
  authenticateToken,
  deleteMultipleSearchHistory
);

export default router;
