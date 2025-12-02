import mongoose, { Document, Schema } from "mongoose";
import { User as UserInterface } from "../interfaces/user.interface";

const userSchema = new Schema<UserInterface>(
  {
    clientId: { type: String, unique: true, required: false },
    name: String,
    email: { type: String, unique: true },
    password: String,
    role: {
      type: String,
      enum: ["admin", "user", "professor"],
      default: "user",
    },

    phone: { type: String, required: false },
    emailId: { type: String, required: false },
    organizationAddress: { type: String, required: false },
    state: { type: String, required: false },
    country: { type: String, required: false },
    gstin: { type: String, required: false },
    gstinNo: { type: String, required: false },
    panNo: { type: String, required: false },
    pincode: { type: Number, required: false },
    remarks: { type: String, required: false },
    organizationCategory: { type: String, required: false },

    authProvider: {
      type: String,
      enum: ["local", "google"],
      default: "local",
    },

    //Professor-related fields
    isApproved: {
      type: Boolean,
      default: false, // admin must approve before access
    },
    specialization: {
      type: String,
      required: false, // domain or area of expertise
    },
  },
  { timestamps: true }
);

export const User = mongoose.model<UserInterface>("User", userSchema);
