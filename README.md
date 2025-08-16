# MangoDesk Website

A modern, AI-powered hiring and training platform website built with Next.js, React, and Tailwind CSS.

## Features

- 🎯 Modern, responsive design with mango-themed color palette
- 🚀 Multiple pages: Home, About, Services, Contact
- 🤖 AI-focused branding and messaging
- 📱 Mobile-first responsive design
- ⚡ Fast performance with Next.js App Router
- 🎨 Beautiful animations and micro-interactions
- 📧 Working contact forms and email integration
- 📅 Calendly integration for booking calls

## Getting Started

### Prerequisites

- Node.js 18+ installed on your machine
- npm or yarn package manager

### Installation

1. **Download and Extract**
   - Download the project as a ZIP file
   - Extract to your desired location
   - Open the folder in VS Code

2. **Install Dependencies**
   \`\`\`bash
   npm install
   \`\`\`

3. **Run Development Server**
   \`\`\`bash
   npm run dev
   \`\`\`

4. **Open in Browser**
   - Navigate to [http://localhost:3000](http://localhost:3000)
   - The website should now be running locally

### Building for Production

\`\`\`bash
npm run build
npm start
\`\`\`

## Project Structure

\`\`\`
mangodesk-website/
├── app/
│   ├── page.tsx          # Home page
│   ├── about/page.tsx    # About page
│   ├── services/page.tsx # Services page
│   ├── contact/page.tsx  # Contact page
│   └── layout.tsx        # Root layout
├── components/
│   ├── header.tsx        # Navigation header
│   ├── hero-section.tsx  # Hero section
│   ├── how-it-works.tsx  # Process steps
│   ├── services.tsx      # Services grid
│   ├── team.tsx          # Team section
│   ├── contact.tsx       # Contact form
│   ├── footer.tsx        # Footer
│   └── ui/               # UI components
├── public/               # Static assets
└── README.md
\`\`\`

## Key Features

### Navigation
- Smooth scrolling to sections on home page
- Proper routing between pages
- Mobile-responsive hamburger menu

### Contact Integration
- Email: founders@mangodesk.com
- Calendly booking: https://calendly.com/d/cv68-wg4-ypr
- Working contact forms with mailto integration

### Team Section
- **Ankith Subramanya** - Co-founder & CEO
  - Previously at Scale AI
  - UIUC Computer Science graduate
- **Ananth Subramanya** - Co-founder & CTO  
  - Founded Lumio (7-figure revenue)
  - UW-Madison Computer Science graduate

## Customization

### Colors
The website uses a mango-themed color palette:
- Primary: Mango Yellow (#FFC947)
- Secondary: Deep Blue (#1F2F56)
- Accent: Coral Pink (#FF6B6B)

### Content
All content can be easily modified in the respective component files. Key sections include:
- Hero messaging
- Service descriptions
- Team information
- Contact details

## Deployment

### Vercel (Recommended)
1. Push code to GitHub
2. Connect repository to Vercel
3. Deploy automatically

### Other Platforms
The website can be deployed to any platform that supports Next.js:
- Netlify
- AWS Amplify
- Railway
- DigitalOcean App Platform

## Support

For questions or support:
- Email: founders@mangodesk.com
- Book a call: https://calendly.com/d/cv68-wg4-ypr

## License

© 2024 MangoDesk. All rights reserved.
