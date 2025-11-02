# Client - Portfolio Website Frontend

A modern, responsive frontend application built with Next.js 16, TypeScript, and Tailwind CSS. This client application provides a professional portfolio showcase with dynamic project displays, contact functionality, and an admin panel.

## 🚀 Tech Stack

- **Next.js 16** - React framework with App Router and Turbopack
- **React 19** - Latest React with enhanced performance
- **TypeScript** - Type-safe development
- **Tailwind CSS 4** - Utility-first CSS framework with latest features
- **PostCSS & Autoprefixer** - CSS processing and compatibility

## 📁 Project Structure

```
client/
├── app/                    # Next.js App Router
│   ├── admin/             # Admin panel pages
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Homepage
│   └── globals.css        # Global styles
├── components/            # Reusable React components
├── contexts/              # React Context providers
├── lib/                   # Utilities and API client
├── types/                 # TypeScript type definitions
├── public/                # Static assets
└── middleware.ts          # Next.js middleware
```

## ✨ Features

- ✅ **Server-Side Rendering (SSR)** - Optimal performance and SEO
- ✅ **Responsive Design** - Mobile-first approach
- ✅ **Dynamic Project Showcase** - Fetch and display projects from API
- ✅ **Contact Form** - Client-side validation and API integration
- ✅ **Admin Panel** - Protected routes for content management
- ✅ **Type Safety** - Full TypeScript support
- ✅ **Modern CSS** - Tailwind CSS 4 with advanced features
- ✅ **Fast Refresh** - Instant feedback during development

## 🛠️ Prerequisites

- **Node.js** (v18 or higher)
- **npm** or **yarn**
- Running backend server (see server README)

## 📦 Installation

1. **Navigate to client directory**
   ```bash
   cd client
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   ```bash
   cp .env.local.example .env.local
   ```

4. **Edit `.env.local` with your settings**
   ```env
   NEXT_PUBLIC_API_URL=http://localhost:5000/api
   ```

## 🏃‍♂️ Running the Application

### Development Mode
```bash
npm run dev
```
The application will run on `http://localhost:3000` with Turbopack for faster builds.

### Production Build
```bash
npm run build
npm start
```

### Linting
```bash
npm run lint
```

## 🔧 Configuration

### Environment Variables

Create a `.env.local` file in the client directory:

```env
# API Configuration
NEXT_PUBLIC_API_URL=http://localhost:5000/api

# Add other environment variables as needed
```

### Tailwind CSS

Customize styles in `tailwind.config.ts`:
```typescript
import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      // Your custom theme configuration
    },
  },
  plugins: [],
}
export default config
```

## 📝 Key Components

### Pages
- **Homepage** (`app/page.tsx`) - Landing page with hero, projects, about, and contact sections
- **Admin Panel** (`app/admin/*`) - Protected administrative interface

### Components
- Reusable UI components located in `components/`
- Context providers in `contexts/`
- API utilities in `lib/`

## 🎨 Customization

1. **Update Personal Information**
   - Edit hero section content
   - Modify about section details
   - Update social media links

2. **Styling**
   - Customize Tailwind configuration
   - Modify global styles in `app/globals.css`
   - Adjust component-specific styles

3. **Add New Pages**
   - Create new routes in `app/` directory
   - Follow Next.js App Router conventions

## 🔐 Middleware

The application includes middleware (`middleware.ts`) for:
- Route protection
- Authentication checks
- Request preprocessing

## 🚀 Deployment

### Vercel (Recommended)
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Other Platforms
1. Build the application: `npm run build`
2. Upload the `.next` folder and `package.json`
3. Set environment variables
4. Run `npm start`

## 📚 Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [React Documentation](https://react.dev)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [TypeScript Documentation](https://www.typescriptlang.org/docs)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📄 License

MIT

## 💡 Tips

- Use `npm run dev` with Turbopack for fastest development experience
- Keep components modular and reusable
- Follow TypeScript best practices
- Ensure responsive design across all breakpoints
- Test on multiple browsers before deployment
