import nodemailer from 'nodemailer';
import { mailConfig } from '../config/mailtrap.js';

const transporter = nodemailer.createTransport(mailConfig);

export const sendMail = async ({ to, subject, text, html }) => {
  try { 
    const info = await transporter.sendMail({
      from: '"Your App" <no-reply@yourapp.com>',
      to,
      subject,
      text,
      html, 
    });

    console.log('Email sent: %s', info.messageId);
    return info;
  } catch (error) {
    console.error('Email send failed:', error);
    throw error;
  }
};
