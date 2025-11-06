# LSF Kosova - Modern Construction Website

A stunning, modern website for LSF Kosova construction company built with Next.js, TypeScript, React, Express.js, and Tailwind CSS.

## 🚀 Features

- **Modern UI/UX**: Beautiful, responsive design with smooth animations
- **3D Effects**: Interactive hero section with canvas animations
- **Advanced Gallery**: Filterable gallery with lightbox modal
- **Contact Form**: Fully functional contact form with validation
- **Smooth Animations**: Framer Motion animations throughout
- **Mobile Responsive**: Fully responsive design for all devices
- **Performance Optimized**: Fast loading times and optimized assets

## 🛠️ Tech Stack

- **Frontend**:
  - Next.js 14 (App Router)
  - TypeScript
  - React 18
  - Tailwind CSS
  - Framer Motion
  - React Hook Form
  - Zod (Validation)

- **Backend**:
  - Express.js
  - Node.js
  - Nodemailer (Email sending)

## 📦 Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd lsf-kosova
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env
```

Edit `.env` and add your SMTP configuration:
```
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
CONTACT_EMAIL=info@lsf-kosova.com
PORT=3001
NEXT_PUBLIC_API_URL=http://localhost:3001
```

4. Run the development server:
```bash
# Terminal 1 - Next.js frontend
npm run dev

# Terminal 2 - Express.js backend
npm run server:dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📁 Project Structure

```
lsf-kosova/
├── app/                    # Next.js app directory
│   ├── api/               # API routes
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Home page
│   └── globals.css        # Global styles
├── components/            # React components
│   ├── Header.tsx         # Navigation header
│   ├── Hero.tsx           # Hero section
│   ├── About.tsx          # About section
│   ├── Services.tsx       # Services section
│   ├── Products.tsx       # Products section
│   ├── Gallery.tsx        # Gallery section
│   ├── Contact.tsx        # Contact section
│   └── Footer.tsx         # Footer component
├── server/                # Express.js server
│   └── index.js           # Server entry point
├── public/                # Static files
├── package.json           # Dependencies
├── tsconfig.json          # TypeScript config
├── tailwind.config.ts     # Tailwind config
└── next.config.js         # Next.js config
```

## 🎨 Customization

### Colors
Edit `tailwind.config.ts` to customize the color scheme:
```typescript
colors: {
  primary: {
    500: '#ff6600', // Main brand color
    // ... other shades
  }
}
```

### Content
Update content in component files:
- `components/About.tsx` - About section content
- `components/Services.tsx` - Services list
- `components/Products.tsx` - Products list
- `components/Gallery.tsx` - Gallery images

## 📧 Email Configuration

The contact form uses Nodemailer to send emails. Configure your SMTP settings in `.env`:

For Gmail:
1. Enable 2-factor authentication
2. Generate an App Password
3. Use the App Password in `SMTP_PASS`

## 🚀 Deployment

### Vercel (Recommended for Next.js)

1. Push your code to GitHub
2. Import project in Vercel
3. Add environment variables
4. Deploy

### Server Deployment

1. Build the Next.js app:
```bash
npm run build
```

2. Start the production server:
```bash
npm start
```

3. Run Express server separately:
```bash
npm run server
```

## 📝 Scripts

- `npm run dev` - Start Next.js development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run server` - Start Express server
- `npm run server:dev` - Start Express server with nodemon
- `npm run lint` - Run ESLint

## 🔧 Configuration

### SMTP Settings
The contact form requires SMTP configuration. Update `.env` with your email service credentials.

### API URL
In production, set `NEXT_PUBLIC_API_URL` to your Express server URL.

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- LSF Kosova for the content and design inspiration
- Next.js team for the amazing framework
- Framer Motion for smooth animations
- All contributors and open-source libraries used

## 📞 Support

For support, email info@lsf-kosova.com or contact us through the website.

---

Built with ❤️ for LSF Kosova

