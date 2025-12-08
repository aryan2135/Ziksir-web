import { sendEmail } from "./sendEmail";
import { otpTemplate } from "./templates/otpTemplate";

export const sendOtpEmail = async (to: string, otp: string) => {
  const html = otpTemplate(otp);

  return sendEmail({
    to,
    subject: "Your OTP Code - ziksir",
    htmlContent: html,});
};
