import { mailTransporter } from "../../config/nodemailer";
import { env } from "../../config/env";

interface SendEmailOptions {
  to: string;
  subject: string;
  htmlContent: string;
  textContent?: string; // optional plain-text fallback
}

/**
 * Sends an email using the configured mail transporter.
 * - Uses env.SMTP_USER as the "from" address.
 * - Adds structured logging for success and failure (without leaking secrets).
 */
export const sendEmail = async ({
  to,
  subject,
  htmlContent,
  textContent,
}: SendEmailOptions) => {
  // Basic sanity checks (avoid silent failures)
  if (!env.SMTP_USER) {
    console.error(" SMTP_USER is not defined in environment variables");
    throw new Error("Email configuration error: missing SMTP_USER");
  }

  try {
    console.log(" [sendEmail] Attempting to send email", {
      to,
      subject,
      from: env.SMTP_USER,
      nodeEnv: env.NODE_ENV,
      timestamp: new Date().toISOString(),
    });

    const info = await mailTransporter.sendMail({
      from: `"ziksir" <${env.SMTP_USER}>`,
      to,
      subject,
      html: htmlContent,
      // optional plain text for better deliverability
      text: textContent,
    });

    console.log(" [sendEmail] Email sent successfully", {
      to,
      subject,
      messageId: info.messageId,
      response: info.response,
      timestamp: new Date().toISOString(),
    });

    return info;
  } catch (error: any) {
    // Avoid logging huge objects or secrets; log only safe fields
    console.error(" [sendEmail] Error sending email", {
      to,
      subject,
      from: env.SMTP_USER,
      message: error?.message,
      name: error?.name,
      code: error?.code,
      errno: error?.errno,
      timestamp: new Date().toISOString(),
    });

    // Wrap in a generic error so controllers/services don’t leak internal details to clients
    throw new Error("Failed to send email. Please try again later.");
  }
};
