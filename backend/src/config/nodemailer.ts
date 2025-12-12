import nodemailer from "nodemailer";
import { env } from "./env";

export const mailTransporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 587,
  secure: false, // TLS starts after connection
  auth: {
    user: env.SMTP_USER,
    pass: env.SMTP_PASS, // MUST be Gmail App Password
  },
  tls: {
    rejectUnauthorized: false, // For development only
  },
  secure: true, // Use TLS
  port: 465, // Gmail SMTP port
});

// Verify connection on startup
mailTransporter.verify((error, success) => {
  if (error) {
    console.error(" SMTP connection failed:", error.message);
  } else {
    console.log(" SMTP server ready to send emails");
  }
});
