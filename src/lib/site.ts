/** Shown on the website and in mailto links */
export const publicContactEmail = "admin@g4usecurityservices.com";

/** Where the contact form sends submissions (set via CONTACT_EMAIL env) */
export const formDeliveryEmail =
  process.env.CONTACT_EMAIL ?? publicContactEmail;
