# EmailJS Setup Guide

Follow these steps to configure EmailJS so you can receive real emails to **sirsuperman123@gmail.com**:

## Step 1: Create EmailJS Account

1. Go to [https://www.emailjs.com/](https://www.emailjs.com/)
2. Click "Sign Up" and create a free account
3. Verify your email address

## Step 2: Add Email Service

1. After logging in, go to **Email Services** in the dashboard
2. Click **Add New Service**
3. Choose your email provider:
   - **Gmail** (recommended for sirsuperman123@gmail.com)
   - Or choose Outlook, Yahoo, etc.
4. Click **Connect Account** and authorize EmailJS to access your email
5. Once connected, you'll see a **Service ID** (e.g., `service_xxxxxxx`)
   - Copy this Service ID

## Step 3: Create Email Template

1. Go to **Email Templates** in the dashboard
2. Click **Create New Template**
3. Choose a template name (e.g., "Portfolio Contact Form")
4. Configure the template:

   **To Email:** `sirsuperman123@gmail.com`
   
   **From Name:** `{{from_name}}`
   
   **From Email:** `{{from_email}}`
   
   **Subject:** `New Contact Form Message from {{from_name}}`
   
   **Content/Message:**
   ```
   You have received a new message from your portfolio contact form.
   
   Name: {{from_name}}
   Email: {{from_email}}
   Phone: {{phone}}
   
   Message:
   {{message}}
   ```

5. Click **Save**
6. You'll see a **Template ID** (e.g., `template_xxxxxxx`)
   - Copy this Template ID

## Step 4: Get Public Key

1. Go to **Account** → **General** → **API Keys**
2. Copy your **Public Key** (e.g., `xxxxxxxxxxxxxxxxxxxx`)

## Step 5: Update Configuration File

1. Open `src/config/emailjs.config.js` in your project
2. Replace the placeholder values:

```javascript
export const emailjsConfig = {
  serviceID: "service_xxxxxxx",      // Your Service ID from Step 2
  templateID: "template_xxxxxxx",   // Your Template ID from Step 3
  publicKey: "xxxxxxxxxxxxxxxxxxxx", // Your Public Key from Step 4
};
```

## Step 6: Test the Form

1. Start your development server: `npm run dev`
2. Navigate to the Contact page
3. Fill out the form and submit
4. Check your email inbox at **sirsuperman123@gmail.com**

## Troubleshooting

- **Form not sending?** Check browser console for errors
- **Email not received?** Check spam folder
- **Service ID/Template ID error?** Make sure you copied the correct IDs
- **Public Key error?** Ensure you're using the Public Key, not Private Key

## Free Tier Limits

EmailJS free tier includes:
- 200 emails per month
- Perfect for portfolio websites!

---

**Need Help?** Visit [EmailJS Documentation](https://www.emailjs.com/docs/)
