import nodemailer from 'nodemailer';
import dotenv from 'dotenv';

dotenv.config();

// Create transporter based on environment variables
const createTransporter = () => {
  // If using SMTP
  if (process.env.SMTP_HOST) {
    return nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: parseInt(process.env.SMTP_PORT) || 587,
      secure: process.env.SMTP_SECURE === 'true',
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS
      }
    });
  }

  // If using Gmail
  if (process.env.GMAIL_USER) {
    return nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.GMAIL_USER,
        pass: process.env.GMAIL_APP_PASSWORD
      }
    });
  }

  // Fallback to ethereal for development
  return nodemailer.createTransport({
    host: 'smtp.ethereal.email',
    port: 587,
    auth: {
      user: 'test@ethereal.email',
      pass: 'test'
    }
  });
};

const transporter = createTransporter();

export const sendEmail = async ({ to, subject, html, text, from }) => {
  try {
    const mailOptions = {
      from: from || process.env.EMAIL_FROM || 'NextEra <noreply@nextera.pt>',
      to,
      subject,
      html,
      text: text || html.replace(/<[^>]*>/g, '')
    };

    const info = await transporter.sendMail(mailOptions);
    console.log('Email sent:', info.messageId);
    return info;
  } catch (error) {
    console.error('Send email error:', error);
    throw error;
  }
};

export const sendBulkEmail = async (recipients, { subject, html, text }) => {
  const results = [];
  
  for (const recipient of recipients) {
    try {
      const info = await sendEmail({
        to: recipient.email,
        subject,
        html: html.replace('{{name}}', recipient.name || 'Subscritor'),
        text
      });
      results.push({ email: recipient.email, success: true, messageId: info.messageId });
    } catch (error) {
      results.push({ email: recipient.email, success: false, error: error.message });
    }
  }

  return results;
};

export default { sendEmail, sendBulkEmail };
