import nodemailer from "nodemailer";
import { config } from "../config/env.js";

const getTransporter = () => {
  if (!config.smtp.host || !config.smtp.user || !config.smtp.pass) return null;
  return nodemailer.createTransport({
    host: config.smtp.host,
    port: config.smtp.port,
    secure: false,
    auth: {
      user: config.smtp.user,
      pass: config.smtp.pass,
    },
  });
};

export const sendVisitConfirmationEmail = async ({ to, clientName, propertyTitle, date, time }) => {
  const transporter = getTransporter();
  if (!transporter || !to) return;

  await transporter.sendMail({
    from: config.smtp.from,
    to,
    subject: "Visit request received",
    text: `Hello ${clientName}, your visit request for ${propertyTitle} on ${date} at ${time} was received.`,
  });
};

export const notifyAutomationWebhook = async (payload) => {
  if (!config.n8nWebhookUrl) return;
  try {
    await fetch(config.n8nWebhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
  } catch (error) {
    console.error("n8n webhook error", error.message);
  }
};
