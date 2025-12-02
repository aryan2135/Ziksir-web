import { User as UserInterface, UserData } from "../interfaces/user.interface";
import { User } from "../models/user.model";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

class AuthService {
  // Normal User Signup (no professor/admin self-assign)
  async signup(userData: Partial<UserData>): Promise<UserInterface> {
    const existingUser = await User.findOne({ email: userData.email });
    if (existingUser) {
      throw new Error("User with this email already exists.");
    }

    // Ensure no direct professor/admin signup
    const safeRole =
      userData.role === "admin" || userData.role === "professor"
        ? "user"
        : userData.role || "user";

    if (!userData.password) {
      throw new Error("Password is required.");
    }

    const hashedPassword = await bcrypt.hash(userData.password, 10);

    const newUser = new User({
      name: userData.name,
      email: userData.email,
      password: hashedPassword,
      role: safeRole,
      phone: userData.phone || "",
      organizationCategory: userData.organizationCategory || "",
      organizationAddress: userData.organizationAddress || "",
      specialization: userData.specialization || "",
      isApproved: userData.isApproved ?? false,
    });

    return await newUser.save();
  }

  // Admin creates professor
  async createProfessor(userData: Partial<UserData>): Promise<UserInterface> {
    const existingUser = await User.findOne({ email: userData.email });
    if (existingUser) {
      throw new Error("User with this email already exists.");
    }

    if (!userData.password) {
      throw new Error("Password is required.");
    }

    const hashedPassword = await bcrypt.hash(userData.password, 10);

    const newProfessor = new User({
      name: userData.name,
      email: userData.email,
      password: hashedPassword,
      role: "professor", 
      specialization: userData.specialization || "",
      isApproved: true,
    });

    return await newProfessor.save();
  }

  async makeProfessor(userId: string): Promise<UserInterface | null> {
  return await User.findByIdAndUpdate(
    userId,
    { role: "professor" },
    { new: true }
  ).select("-password");
}

  //  Login user
  async login(
    email: string,
    password: string
  ): Promise<{ token: string; user: UserInterface }> {
    const user = await User.findOne({ email });
    if (!user) throw new Error("Invalid email or password.");

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) throw new Error("Invalid email or password.");

    const token = jwt.sign(
      { id: user._id , role: user.role },
      process.env.JWT_SECRET || "your_jwt_secret",
      { expiresIn: "7d" }
    );

    return { token, user };
  }

  async getTotalUserCount(): Promise<number> {
    return await User.countDocuments();
  }

  async getAllUsers(): Promise<UserInterface[]> {
    return await User.find().select("-password");
  }

  async getUserById(userId: string): Promise<UserInterface | null> {
    return await User.findById(userId).select("-password");
  }

  async updateUser(
    userId: string,
    userData: Partial<UserData>
  ): Promise<UserInterface | null> {
    return await User.findByIdAndUpdate(
      userId,
      { $set: userData },
      { new: true, runValidators: true }
    ).select("-password");
  }

  async deleteUser(userId: string): Promise<UserInterface | null> {
    return await User.findByIdAndDelete(userId);
  }

  async changePassword(
    userId: string,
    newPassword: string
  ): Promise<UserInterface | null> {
    const hashedPassword = await bcrypt.hash(newPassword, 10);
    return await User.findByIdAndUpdate(
      userId,
      { password: hashedPassword },
      { new: true, runValidators: true }
    ).select("-password");
  }

  async isEmailExists(email: string): Promise<UserInterface | null> {
    return await User.findOne({ email });
  }

  // 🌐 Google OAuth Login
  async loginViaGoogle(profile: {
    id: string;
    displayName: string;
    emails?: { value: string }[];
    photos?: { value: string }[];
  }) {
    const existingUser = await User.findOne({ clientId: profile.id });

    if (existingUser) return existingUser;

    const newUser = await User.create({
      name: profile.displayName,
      email: profile.emails?.[0]?.value || "",
      clientId: profile.id,
      authProvider: "google",
      role: "user",
    });

    return newUser;
  }
}

export const authService = new AuthService();
