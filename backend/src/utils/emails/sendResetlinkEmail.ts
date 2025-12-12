import { sendEmail } from "./sendEmail";
import { resetLinkTemplate } from "./templates/resetLinkTemplate";

export const sendResetLinkEmail = async (to: string, resetLink: string) => {
  const html = resetLinkTemplate(resetLink);

  return sendEmail({
    to,
    subject: "Reset Your Password - ziksir",
    htmlContent: html,});
};
