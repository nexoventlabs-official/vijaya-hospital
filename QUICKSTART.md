# Quick Start Guide - Vijaya Hospital Website

## Getting Started in 3 Steps

### 1. Start the Development Server

Open your terminal in the `vijaya-hospital` folder and run:

```bash
npm start
```

The website will automatically open in your browser at `http://localhost:3000`

### 2. Explore the Website

Navigate through all pages:
- **Home** - Main landing page
- **About** - Hospital information
- **Services** - Medical services offered
- **Doctors** - Medical team
- **Contact** - Contact form and details
- **Terms and Conditions** - Legal terms (footer link)
- **Privacy Policy** - Privacy information (footer link)

### 3. Customize for Your Hospital

#### Essential Customizations:

**A. Update Contact Information**

Edit `src/components/Footer.tsx` and `src/pages/Contact.tsx`:
- Replace address, phone, email
- Update working hours

**B. Update Hospital Name**

Edit `src/components/Header.tsx`:
- Change "Vijaya Hospital" to your hospital name

**C. Customize Services**

Edit `src/pages/Services.tsx`:
- Modify the services array with your actual services

**D. Update Doctor Information**

Edit `src/pages/Doctors.tsx`:
- Replace with your actual doctors' information

**E. Legal Pages (Important for Meta Verification)**

Edit these files with your specific legal information:
- `src/pages/TermsAndConditions.tsx`
- `src/pages/PrivacyPolicy.tsx`

Update:
- Hospital legal name and address
- Contact information
- Jurisdiction and governing law
- Specific policies and procedures

## Building for Production

When ready to deploy:

```bash
npm run build
```

This creates a `build` folder with optimized files ready for deployment.

## Deployment

### Option 1: Netlify (Easiest)
1. Create account at netlify.com
2. Drag and drop the `build` folder
3. Done!

### Option 2: Vercel
1. Create account at vercel.com
2. Import your project
3. Deploy automatically

### Option 3: Traditional Hosting
1. Run `npm run build`
2. Upload contents of `build` folder to your web server
3. Configure your domain

## Meta Business Verification

The Terms and Conditions and Privacy Policy pages are designed to meet Meta's requirements:

✅ Clear privacy policy explaining data collection and usage
✅ Terms of service outlining user rights and responsibilities
✅ Contact information for privacy concerns
✅ Data security and protection measures
✅ User rights and consent information

### Before Submitting to Meta:

1. Ensure all contact information is accurate and working
2. Verify email addresses are active
3. Test all forms and links
4. Review and customize legal pages for your specific jurisdiction
5. Ensure website is publicly accessible

## Need Help?

- Check the main README.md for detailed information
- Review React documentation: https://react.dev
- Contact: info@vijayahospital.com

## Color Scheme

- Primary Blue: `#2c5f8d`
- Secondary Blue: `#4a9fd8`
- Background: `#f8f9fa`
- Text: `#333`

Change these in the respective CSS files to match your branding.

---

**Ready to launch your hospital website! 🏥**
