import emailjs from 'emailjs-com';
import { siteConfig } from '@/config/site';

/** Emails Anand. Used by the contact form and the pre-booking brief. */
export const sendInquiry = (p: { name: string; email: string; message: string }) =>
  emailjs.send(siteConfig.emailjs.service, siteConfig.emailjs.template, p, siteConfig.emailjs.publicKey);
