# Vijaya Hospital Website

A professional, fully-responsive React website for Vijaya Hospital with comprehensive pages designed for Meta Business verification compliance.

## Features

- **Modern React Application** built with TypeScript
- **Responsive Design** that works on all devices
- **Complete Navigation** with Header and Footer components
- **Multiple Pages:**
  - Home - Landing page with hospital overview
  - About - Hospital mission, vision, and values
  - Services - Comprehensive list of medical services
  - Doctors - Team of medical professionals
  - Contact - Contact form and information
  - Terms and Conditions - Comprehensive legal terms (Meta compliant)
  - Privacy Policy - Detailed privacy policy (Meta compliant)

## Meta Business Verification Compliance

The Terms and Conditions and Privacy Policy pages are specifically designed to meet Meta Business verification requirements, including:

- Clear data collection and usage policies
- User rights and responsibilities
- Service terms and limitations
- Contact information and dispute resolution
- GDPR and privacy law compliance considerations
- Comprehensive medical information handling policies

## Installation

1. Navigate to the project directory:
```bash
cd vijaya-hospital
```

2. Install dependencies (already done):
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

The application will open at [http://localhost:3000](http://localhost:3000)

## Available Scripts

- `npm start` - Runs the app in development mode
- `npm run build` - Builds the app for production
- `npm test` - Launches the test runner
- `npm run eject` - Ejects from Create React App (one-way operation)

## Project Structure

```
vijaya-hospital/
├── public/
├── src/
│   ├── components/
│   │   ├── Header.tsx
│   │   ├── Header.css
│   │   ├── Footer.tsx
│   │   └── Footer.css
│   ├── pages/
│   │   ├── Home.tsx
│   │   ├── Home.css
│   │   ├── About.tsx
│   │   ├── About.css
│   │   ├── Services.tsx
│   │   ├── Services.css
│   │   ├── Doctors.tsx
│   │   ├── Doctors.css
│   │   ├── Contact.tsx
│   │   ├── Contact.css
│   │   ├── TermsAndConditions.tsx
│   │   ├── PrivacyPolicy.tsx
│   │   └── Legal.css
│   ├── App.tsx
│   ├── App.css
│   ├── index.tsx
│   └── index.css
└── package.json
```

## Customization

### Update Hospital Information

1. **Contact Details**: Edit `src/components/Footer.tsx` and `src/pages/Contact.tsx`
2. **Hospital Name**: Update in `src/components/Header.tsx`
3. **Services**: Modify the services array in `src/pages/Services.tsx`
4. **Doctors**: Update the doctors array in `src/pages/Doctors.tsx`
5. **Legal Pages**: Customize `src/pages/TermsAndConditions.tsx` and `src/pages/PrivacyPolicy.tsx` with your specific legal requirements

### Styling

- Global styles: `src/App.css` and `src/index.css`
- Component-specific styles: Individual CSS files in components and pages folders
- Color scheme: Primary color `#2c5f8d`, Secondary color `#4a9fd8`

## Deployment

### Build for Production

```bash
npm run build
```

This creates an optimized production build in the `build` folder.

### Deployment Options

- **Netlify**: Drag and drop the `build` folder
- **Vercel**: Connect your GitHub repository
- **GitHub Pages**: Use `gh-pages` package
- **Traditional Hosting**: Upload `build` folder contents to your web server

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## License

© 2026 Vijaya Hospital. All rights reserved.

## Support

For questions or support, contact:
- Email: info@vijayahospital.com
- Phone: +91 123 456 7890
