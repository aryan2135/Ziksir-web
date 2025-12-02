import mongoose, { Schema, Document } from "mongoose";

interface IProfessorConsulting extends Document {
  problemStatement: string;
  skillsRequired: string[];
  requirementType: string;
  domain: string;
  originalId: mongoose.Types.ObjectId;
  status: string;
}

const ProfessorConsultingSchema = new Schema<IProfessorConsulting>(
  {
    problemStatement: { type: String, required: true },
    skillsRequired: { type: [String], default: [] },
    requirementType: { type: String },
    domain: { type: String },
    originalId: { type: Schema.Types.ObjectId, ref: "Consulting" },
    status: { type: String, default: "pending" },
  },
  { timestamps: true }
);

export const ProfessorConsultingModel = mongoose.model<IProfessorConsulting>(
  "ProfessorConsulting",
  ProfessorConsultingSchema
);
