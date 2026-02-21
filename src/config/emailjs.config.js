// EmailJS Configuration
// 
// 📧 SETUP INSTRUCTIONS:
// 1. Go to https://www.emailjs.com/ and create a free account
// 2. Add Email Service (Gmail recommended for sirsuperman123@gmail.com)
// 3. Create Email Template with these variables:
//    - {{from_name}}, {{from_email}}, {{phone}}, {{message}}
//    - Set "To Email" to: sirsuperman123@gmail.com
// 4. Get your Public Key from Account > API Keys
// 5. Replace the values below with your credentials
//
// 📖 Detailed guide: See EMAILJS_SETUP.md file in project root

export const emailjsConfig = {
  serviceID: "YOUR_SERVICE_ID", // Replace with your EmailJS Service ID (e.g., "service_xxxxxxx")
  templateID: "YOUR_TEMPLATE_ID", // Replace with your EmailJS Template ID (e.g., "template_xxxxxxx")
  publicKey: "YOUR_PUBLIC_KEY", // Replace with your EmailJS Public Key
};

// Example Template Variables to use in EmailJS:
// - {{from_name}} - Sender's name
// - {{from_email}} - Sender's email
// - {{phone}} - Sender's phone number
// - {{message}} - Message content
