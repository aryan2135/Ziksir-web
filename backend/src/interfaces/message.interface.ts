import { Document } from "mongoose";
export interface IMessage extends Document{
  name: string;
  email: string;
  institution?: string; // Made optional
  message: string;
  createdAt?: Date;
}
