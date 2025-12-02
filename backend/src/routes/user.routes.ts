import express from "express";
import { authController } from "../controllers/user.controller";
import { verifyToken } from "../utils/jwt";
import { protect, authorizeRoles } from "../middlewares/authMiddleware";
import passport from "passport";

const router = express.Router();

router.get("/test", (req, res) => {
  res.json({ message: "Auth route is working!" });
});

//  User registration & login
router.post("/signup", authController.signup);
router.post("/login", authController.login);

//  Google OAuth
router.get("/auth/google", authController.googleAuth);
router.get("/auth/google/callback", authController.googleCallback);

//  Authorization
router.get("/auth/verification", verifyToken, authController.authorization);
router.post("/logout", authController.logout);

// Password & OTP
router.post("/forgot-password", authController.forgotPassword);
router.post("/:id/change-password", authController.changePassword);
router.post("/sendOTP", authController.sendOTP);
router.post("/verifyOTP", authController.verifyUserOtp);

//  Admin-only route to create professors
router.post(
  "/create-professor",
  protect,
  authorizeRoles("admin"),
  authController.createProfessor
);
router.put("/make-professor/:id", protect, authorizeRoles("admin"), authController.makeProfessor);
router.patch("/make-professor/:id", protect, authorizeRoles("admin"), authController.makeProfessor);

//  User management
router.get("/count", authController.getTotalUserCount);
router.get("/", authController.getAllUsers);
router.get("/:id", authController.getUserById);
router.put("/updateUser", verifyToken, authController.updateUser);
router.delete("/:id", authController.deleteUser);

export default router;
