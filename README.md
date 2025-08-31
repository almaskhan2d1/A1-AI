# A1 AI - Intelligent Assistant Platform

A modern AI-powered chat application with image analysis capabilities, built with React, TypeScript, and powered by Google Gemini AI.

## 🚀 Features

- **AI Chat Interface**: Interactive conversations with Google Gemini AI
- **Image Analysis**: Upload and analyze images with AI-powered insights  
- **User Authentication**: Secure login and registration system
- **Chat History**: Persistent conversation history with sidebar navigation
- **Responsive Design**: Modern glassmorphism UI with cyan/blue A1 branding
- **Database Integration**: PostgreSQL with Drizzle ORM for data persistence
- **Real-time Updates**: Live chat interface with typing indicators

## 🔧 Technology Stack

- **Frontend**: React, TypeScript, Tailwind CSS, Vite
- **Backend**: Node.js, Express, PostgreSQL
- **AI**: Google Gemini API (2.5 Flash & Pro models)
- **Database**: PostgreSQL with Drizzle ORM
- **Authentication**: Session-based with secure password hashing
- **UI Components**: Radix UI with shadcn/ui components

## 🏃‍♂️ Quick Start

### Option 1: Local Development

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd a1-ai
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   # Edit .env with your actual values
   ```

4. **Configure database**
   ```bash
   # Set up PostgreSQL locally or use a cloud database
   npm run db:push
   ```

5. **Start the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   ```
   http://localhost:5000
   ```

### Option 2: Deploy to Cloud Platform

Choose your preferred hosting platform and follow the deployment guide in `.env.example`.

## 🔑 Required Environment Variables

### Essential Configuration

```env
# Google Gemini AI API Key (Required)
GEMINI_API_KEY=your_gemini_api_key_here

# Database Connection (Required)  
DATABASE_URL=postgresql://username:password@host:port/database

# Server Configuration
PORT=5000
NODE_ENV=production
```

### Get Your API Keys

1. **Google Gemini API**: Visit [Google AI Studio](https://aistudio.google.com/apikey)
2. **Database**: Use your preferred PostgreSQL provider

## 🌐 Deployment Platforms

The application is ready to deploy on multiple platforms. See `.env.example` for detailed instructions:

- **Railway** - Zero-config deployment with PostgreSQL addon
- **Vercel** - Serverless deployment with Vercel Postgres  
- **Render** - Easy deployment with managed PostgreSQL
- **Heroku** - Classic platform with Heroku Postgres
- **DigitalOcean** - App Platform with managed database
- **AWS** - ECS, Lambda, or EC2 with RDS
- **Google Cloud** - Cloud Run with Cloud SQL

## 📁 Project Structure

```
a1-ai/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   ├── pages/          # Page components
│   │   ├── hooks/          # Custom React hooks
│   │   └── lib/            # Utilities and configuration
├── server/                 # Node.js backend
│   ├── routes.ts          # API routes
│   ├── services/          # External service integrations
│   └── storage.ts         # Database operations
├── shared/                 # Shared types and schemas
│   └── schema.ts          # Database schema definitions
└── package.json
```

## 🔐 Security Features

- **End-to-End Encryption**: All user data is encrypted
- **Secure Authentication**: SHA-256 password hashing
- **Session Management**: Server-side session storage
- **Data Privacy**: GDPR-compliant data handling
- **Input Validation**: Comprehensive request validation

## 🎨 UI/UX Features

- **Modern Design**: Glassmorphism with A1 AI branding
- **Responsive Layout**: Works on desktop, tablet, and mobile
- **Smooth Animations**: Enhanced user interactions
- **Dark Theme**: Cyan/blue color scheme optimized for readability
- **Accessibility**: ARIA labels and keyboard navigation

## 🛠️ Development

### Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production  
npm run db:push      # Push database schema changes
npm run type-check   # TypeScript type checking
```

### Database Operations

```bash
# Push schema changes
npm run db:push

# Generate migrations (if needed)
npm run db:generate

# Reset database (development only)
npm run db:reset
```

## 📄 Legal & Compliance

- **Terms of Service**: `/terms-of-service`
- **Privacy Policy**: `/privacy-policy`  
- **Data Removal**: Email `help.a1inc@gmail.com`
- **GDPR Compliant**: Right to access, correct, and delete data

## 🤝 Support

For support, feature requests, or data removal:
- **Email**: help.a1inc@gmail.com
- **Issues**: Use GitHub issues for bug reports

## 📋 License

© 2024 A1 AI Assistant. All rights reserved.  
Owned by Almas Khan & Powered by A1 INC.

---

**Note**: This is a prototype AI system. While we implement strong security measures, please be mindful when sharing sensitive information during this development phase.