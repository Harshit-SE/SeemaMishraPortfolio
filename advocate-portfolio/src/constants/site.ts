import type { SiteConfig } from '@/types';

/**
 * SITE_CONFIG
 * ------------------------------------------------------------------
 * Every value below is PLACEHOLDER DATA. We're centralizing it in one
 * file (instead of typing "Advocate Name" inside five different
 * components) for one reason: when the real advocate is ready to launch,
 * they edit THIS file only, and the new name/phone/email/address ripples
 * out to the Hero, Contact section, and Footer automatically.
 *
 * 🔴 REPLACE BEFORE LAUNCH — every field in this file is a placeholder.
 */
export const SITE_CONFIG: SiteConfig = {
  advocateName: 'Advocate Full Name', // 🔴 REPLACE
  designation: 'High Court Advocate',
  shortIntro:
    'Over a decade of experience representing clients in civil, criminal, and constitutional matters before the High Court.', // 🔴 REPLACE

  phone: '+91 98765 43210', // 🔴 REPLACE
  whatsappNumber: '919876543210', // 🔴 REPLACE — digits only, country code first, no spaces or symbols
  email: 'contact@advocatename.in', // 🔴 REPLACE

  address: {
    line1: 'Chamber No. 000, High Court Building', // 🔴 REPLACE
    line2: 'Bar Association Wing',
    city: 'City',
    state: 'State',
    pincode: '000000',
  },

  socials: [
    { label: 'LinkedIn', url: 'https://linkedin.com/' }, // 🔴 REPLACE
  ],
};
