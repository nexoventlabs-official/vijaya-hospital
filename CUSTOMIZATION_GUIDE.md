# Customization Guide

## Quick Customization Checklist

This guide helps you customize the Vijaya Hospital website for your own hospital.

## 🏥 Step 1: Hospital Name

### Files to Update:
1. **src/components/Header.tsx** (Line 15)
   ```tsx
   <h1>Vijaya Hospital</h1>
   ```
   Change to: `<h1>Your Hospital Name</h1>`

2. **src/components/Footer.tsx** (Line 12)
   ```tsx
   <h3>Vijaya Hospital</h3>
   ```
   Change to: `<h3>Your Hospital Name</h3>`

3. **public/index.html** (Title tag)
   ```html
   <title>Vijaya Hospital - Quality Healthcare Services</title>
   ```
   Change to: `<title>Your Hospital Name - Quality Healthcare Services</title>`

4. **public/manifest.json**
   ```json
   "short_name": "Vijaya Hospital",
   "name": "Vijaya Hospital - Quality Healthcare Services",
   ```

## 📞 Step 2: Contact Information

### src/components/Footer.tsx (Lines 28-31)
```tsx
<li>📍 123 Healthcare Avenue, Medical District</li>
<li>📞 +91 123 456 7890</li>
<li>✉️ info@vijayahospital.com</li>
<li>🕐 24/7 Emergency Services</li>
```

Replace with your actual:
- Address
- Phone number
- Email address
- Working hours

### src/pages/Contact.tsx (Lines 35-50)
Update all contact information in the contact page:
- Address
- Phone numbers (Main and Emergency)
- Email addresses
- Working hours

## 🏢 Step 3: About Page

### src/pages/About.tsx
Customize these sections:
- **Mission** (Line 13-14)
- **Vision** (Line 16-17)
- **History** (Line 27-28)
- **Accreditations** (Line 30-31)

Replace with your hospital's actual information.

## 💊 Step 4: Services

### src/pages/Services.tsx (Lines 6-59)
Update the services array with your actual services:

```tsx
const services = [
  {
    title: 'Your Service Name',
    description: 'Your service description',
    icon: '🏥' // Choose appropriate emoji
  },
  // Add more services...
];
```

## 👨‍⚕️ Step 5: Doctors

### src/pages/Doctors.tsx (Lines 6-41)
Update the doctors array with your actual medical team:

```tsx
const doctors = [
  {
    name: 'Dr. Your Doctor Name',
    specialty: 'Specialty',
    qualification: 'MBBS, MD, etc.',
    experience: 'X+ years'
  },
  // Add more doctors...
];
```

## 📄 Step 6: Legal Pages (IMPORTANT!)

### src/pages/TermsAndConditions.tsx
Update these critical sections:

1. **Last Updated Date** (Line 9)
   ```tsx
   <p className="last-updated">Last Updated: April 26, 2026</p>
   ```

2. **Contact Information** (Lines 145-149)
   - Email address
   - Phone number
   - Physical address

3. **Governing Law** (Line 127)
   - Update jurisdiction information

### src/pages/PrivacyPolicy.tsx
Update these critical sections:

1. **Last Updated Date** (Line 9)
   ```tsx
   <p className="last-updated">Last Updated: April 26, 2026</p>
   ```

2. **Contact Information** (Lines 185-190)
   - Privacy Officer contact
   - Email address
   - Phone number
   - Physical address

3. **Specific Policies**
   - Review and customize all sections for your jurisdiction
   - Ensure compliance with local privacy laws

## 🎨 Step 7: Colors and Branding

### Update Color Scheme

If you want to change the color scheme, update these files:

1. **src/App.css**
   - Primary color: `#2c5f8d`
   - Secondary color: `#4a9fd8`

2. **src/components/Header.css**
   - Header background: `#2c5f8d`
   - Hover color: `#4a9fd8`

3. **src/pages/Home.css**
   - Hero gradient colors

4. **All other CSS files** - Search and replace color codes

### Find and Replace Colors:
- Find: `#2c5f8d` → Replace with your primary color
- Find: `#4a9fd8` → Replace with your secondary color

## 🖼️ Step 8: Add Logo (Optional)

1. Create a logo image (PNG format recommended)
2. Save as `public/logo.png`
3. Update **src/components/Header.tsx**:

```tsx
<Link to="/" className="logo">
  <img src="/logo.png" alt="Your Hospital" style={{height: '50px'}} />
</Link>
```

## 📧 Step 9: Email Addresses

Search and replace all instances of:
- `info@vijayahospital.com`
- `appointments@vijayahospital.com`
- `legal@vijayahospital.com`
- `privacy@vijayahospital.com`

With your actual email addresses.

## 🔍 Step 10: SEO and Meta Tags

### public/index.html
Update meta tags:
```html
<meta name="description" content="Your hospital description" />
<meta name="keywords" content="your, keywords, here" />
```

## ✅ Verification Checklist

After customization, verify:

- [ ] All instances of "Vijaya Hospital" are replaced
- [ ] All contact information is updated
- [ ] All email addresses are changed
- [ ] Legal pages have current dates
- [ ] Services reflect your actual offerings
- [ ] Doctor information is accurate
- [ ] Colors match your branding (if changed)
- [ ] All links work correctly
- [ ] Contact form is functional
- [ ] No placeholder text remains

## 🧪 Testing After Customization

1. **Start the development server:**
   ```bash
   npm start
   ```

2. **Test all pages:**
   - Navigate to each page
   - Click all links
   - Test the contact form
   - Check mobile responsiveness

3. **Check for errors:**
   - Open browser console (F12)
   - Look for any errors or warnings

4. **Verify content:**
   - Read through all pages
   - Check for typos
   - Ensure all information is accurate

## 🚀 Ready to Deploy?

Once customization is complete:

1. Build for production:
   ```bash
   npm run build
   ```

2. Test the build locally:
   ```bash
   npx serve -s build
   ```

3. Deploy to your hosting service

## 📝 Quick Reference: File Locations

| What to Change | File Location |
|----------------|---------------|
| Hospital Name | `src/components/Header.tsx`, `src/components/Footer.tsx` |
| Contact Info | `src/components/Footer.tsx`, `src/pages/Contact.tsx` |
| About Content | `src/pages/About.tsx` |
| Services | `src/pages/Services.tsx` |
| Doctors | `src/pages/Doctors.tsx` |
| Terms & Conditions | `src/pages/TermsAndConditions.tsx` |
| Privacy Policy | `src/pages/PrivacyPolicy.tsx` |
| Colors | All `.css` files |
| Page Title | `public/index.html` |
| App Name | `public/manifest.json` |

## 💡 Tips

- Use Find & Replace (Ctrl+H) in your code editor for bulk changes
- Test after each major change
- Keep a backup before making extensive modifications
- Update legal pages carefully - consider consulting a lawyer
- Ensure all contact information is working before going live

## ❓ Need Help?

If you encounter issues:
1. Check the browser console for errors
2. Review the README.md for detailed information
3. Ensure all dependencies are installed (`npm install`)
4. Try deleting `node_modules` and running `npm install` again

---

**Happy customizing! 🎨**
