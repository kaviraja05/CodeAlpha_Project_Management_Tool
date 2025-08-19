# 🚀 ProjectFlow - Modern Project Management Platform

<div align="center">

![ProjectFlow Logo](https://via.placeholder.com/200x80/2563eb/ffffff?text=ProjectFlow)

**A comprehensive, real-time project management application built with modern technologies**

[![Next.js](https://img.shields.io/badge/Next.js-14-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
[![Supabase](https://img.shields.io/badge/Supabase-green?style=for-the-badge&logo=supabase)](https://supabase.com/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-CSS-38B2AC?style=for-the-badge&logo=tailwind-css)](https://tailwindcss.com/)

## Demo Video

[Watch Demo Video]([https://drive.google.com/file/d/1Uj6o6ezTOCriaOdjQDfOArP80kGEyvl5/view?usp=drive_link
])
</div>

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Screenshots](#screenshots)
- [Quick Start](#quick-start)
- [Docker Deployment](#docker-deployment)
- [Architecture](#architecture)
- [Challenges Solved](#challenges-solved)
- [Contributing](#contributing)

## 🎯 Overview

ProjectFlow is a full-stack project management platform that enables teams to collaborate effectively through intuitive Kanban boards, real-time updates, and comprehensive project tracking. Built with modern web technologies, it provides a seamless experience across all devices with both light and dark themes.

## ✨ Features

- 🚀 **Modern Tech Stack**: Next.js 14, TypeScript, Tailwind CSS
- 🔐 **Authentication**: Secure user authentication with Supabase Auth
- 📋 **Project Management**: Create and manage projects with team collaboration
- ✅ **Task Management**: Drag-and-drop task boards with status tracking
- 💬 **Real-time Communication**: Comments and mentions within tasks
- 🔔 **Notifications**: Real-time notifications for task updates and assignments
- 📱 **Responsive Design**: Works seamlessly on desktop and mobile devices
- ⚡ **Real-time Updates**: Live updates using Supabase real-time subscriptions
- 🎨 **Beautiful UI**: Clean, professional interface with smooth animations
- 🔒 **Row Level Security**: Secure data access with Supabase RLS policies

## 🛠️ Tech Stack

### Frontend
- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript 5.0
- **Styling**: Tailwind CSS with custom dark theme
- **UI Components**: Headless UI, Custom components
- **State Management**: React Context API
- **Drag & Drop**: @dnd-kit library
- **Icons**: Heroicons
- **Notifications**: React Hot Toast

### Backend
- **Database**: PostgreSQL (via Supabase)
- **Authentication**: Supabase Auth
- **Real-time**: Supabase Real-time subscriptions
- **API**: Supabase REST API
- **Security**: Row Level Security (RLS) policies

### DevOps & Deployment
- **Deployment**: Vercel, Docker support
- **Version Control**: Git
- **Package Manager**: npm
- **Build Tool**: Next.js built-in bundler

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn
- Supabase account

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd project-management-tool
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up Supabase**
   - Create a new project at [supabase.com](https://supabase.com)
   - Copy your project URL and anon key
   - Run the SQL schema from `supabase-schema.sql` in your Supabase SQL editor

4. **Environment Setup**
   ```bash
   cp .env.local.example .env.local
   ```
   
   Fill in your Supabase credentials:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
   ```

5. **Run the development server**
   ```bash
   npm run dev
   ```

6. **Run the development server**
   ```bash
   npm run dev
   ```

7. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🚀 Quick Start

For a faster setup, you can use our setup script:

```bash
# Clone and setup the project
git clone <repository-url>
cd project-management-tool
npm install
cp .env.local.example .env.local

# Edit .env.local with your Supabase credentials
# Then run the development server
npm run dev
```

## Project Structure

```
src/
├── app/                    # Next.js 14 app directory
│   ├── auth/              # Authentication pages
│   ├── dashboard/         # Main application pages
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Landing page
├── components/            # Reusable UI components
│   ├── ui/               # Basic UI components
│   ├── auth/             # Authentication components
│   ├── dashboard/        # Dashboard components
│   └── project/          # Project-specific components
├── lib/                  # Utility functions and configurations
│   ├── supabase.ts       # Supabase client
│   └── utils.ts          # Helper functions
├── stores/               # Zustand state management
├── types/                # TypeScript type definitions
└── hooks/                # Custom React hooks
```

## Database Schema

The application uses the following main tables:

- **profiles**: User profiles and information
- **projects**: Project details and ownership
- **project_members**: Project membership and roles
- **tasks**: Task details, status, and assignments
- **comments**: Task comments and discussions
- **notifications**: User notifications and alerts

## Features Overview

### Authentication
- User registration and login
- Protected routes and role-based access
- Profile management

### Project Management
- Create and manage projects
- Invite team members
- Role-based permissions (Owner, Admin, Member)

### Task Management
- Kanban-style task boards
- Drag-and-drop task organization
- Task assignment and due dates
- Priority levels and status tracking

### Communication
- Task comments and discussions
- User mentions and notifications
- Real-time updates

### Notifications
- In-app notification system
- Real-time alerts for task changes
- Email notifications (configurable)

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🚀 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to [Vercel](https://vercel.com)
3. Add your environment variables in Vercel dashboard
4. Deploy!

### Other Platforms

The app can be deployed to any platform that supports Next.js:
- Netlify
- Railway
- Heroku
- AWS Amplify
- DigitalOcean App Platform

## 📝 Environment Variables

```env
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key

# Next.js Configuration (optional)
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your_nextauth_secret
```

## 🧪 Testing

```bash
# Run type checking
npm run type-check

# Run linting
npm run lint

# Fix linting issues
npm run lint:fix

# Format code
npm run format
```

## 📚 API Documentation

The application uses Supabase for the backend. Key tables:

- `profiles` - User profiles
- `projects` - Project information
- `project_members` - Project membership
- `tasks` - Task details
- `comments` - Task comments
- `notifications` - User notifications

## 🔧 Troubleshooting

### Common Issues

1. **Supabase connection issues**
   - Verify your environment variables
   - Check if your Supabase project is active
   - Ensure RLS policies are properly configured

2. **Real-time not working**
   - Check if real-time is enabled in your Supabase project
   - Verify your subscription filters

3. **Authentication issues**
   - Check your Supabase Auth settings
   - Verify redirect URLs are configured correctly

## Support

For support, create an issue in this repository or contact the development team.
