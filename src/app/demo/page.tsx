'use client'

import Link from 'next/link'
import Image from 'next/image'
import {
  ArrowRightIcon,
  CheckCircleIcon,
  UserGroupIcon,
  ChatBubbleLeftRightIcon,
  BellIcon,
  FolderIcon,
  ClockIcon
} from '@heroicons/react/24/outline'

export default function DemoPage() {
  const features = [
    {
      icon: FolderIcon,
      title: 'Project Management',
      description: 'Organize projects with detailed descriptions and team assignments',
      image: '/screenshots/projects.png'
    },
    {
      icon: CheckCircleIcon,
      title: 'Kanban Boards',
      description: 'Drag-and-drop task management with customizable columns',
      image: '/screenshots/kanban.png'
    },
    {
      icon: UserGroupIcon,
      title: 'Team Collaboration',
      description: 'Real-time updates and team workspace management',
      image: '/screenshots/team.png'
    },
    {
      icon: ClockIcon,
      title: 'Task Management',
      description: 'Comprehensive task tracking with priorities and due dates',
      image: '/screenshots/tasks.png'
    },
    {
      icon: BellIcon,
      title: 'Dashboard Overview',
      description: 'Real-time statistics and project insights at a glance',
      image: '/screenshots/dashboard.png'
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-secondary-100 dark:from-dark-950 dark:to-dark-900">
      {/* Header */}
      <header className="bg-white dark:bg-dark-850 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center">
              <Link href="/" className="text-2xl font-bold text-primary-600 dark:text-primary-400">
                ProjectFlow
              </Link>
            </div>
            <div className="flex items-center space-x-4">
              <Link href="/auth/login" className="btn-secondary">
                Sign In
              </Link>
              <Link href="/auth/signup" className="btn-primary">
                Get Started
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 dark:text-gray-100 mb-6">
            See ProjectFlow
            <span className="text-primary-600 dark:text-primary-400 block">In Action</span>
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 mb-8 max-w-3xl mx-auto">
            Explore the features and capabilities of our modern project management platform.
            See how teams collaborate effectively with real-time updates and intuitive interfaces.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/auth/signup" className="btn-primary text-lg px-8 py-3 inline-flex items-center">
              Start Your Free Trial
              <ArrowRightIcon className="ml-2 h-5 w-5" />
            </Link>
            <Link href="/dashboard" className="btn-secondary text-lg px-8 py-3">
              Try Live Demo
            </Link>
          </div>
        </div>

        {/* Demo Video/Screenshot Section */}
        <div className="mb-20">
          <div className="bg-white dark:bg-dark-850 rounded-2xl shadow-2xl p-8 max-w-5xl mx-auto">
            <div className="aspect-video bg-gradient-to-br from-primary-100 to-primary-200 dark:from-primary-900 dark:to-primary-800 rounded-xl flex items-center justify-center mb-6 relative overflow-hidden">
              {/* Simulated Dashboard Preview */}
              <div className="absolute inset-4 bg-white dark:bg-dark-900 rounded-lg shadow-lg p-4">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-2">
                    <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
                      <span className="text-white text-sm font-bold">PF</span>
                    </div>
                    <span className="font-semibold text-gray-900 dark:text-gray-100">ProjectFlow</span>
                  </div>
                  <div className="flex space-x-2">
                    <div className="w-6 h-6 bg-gray-200 dark:bg-gray-700 rounded"></div>
                    <div className="w-6 h-6 bg-gray-200 dark:bg-gray-700 rounded"></div>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3 mb-4">
                  <div className="bg-blue-50 dark:bg-blue-900/20 p-3 rounded-lg">
                    <div className="text-xs text-blue-600 dark:text-blue-400 mb-1">Active Projects</div>
                    <div className="text-lg font-bold text-blue-900 dark:text-blue-100">12</div>
                  </div>
                  <div className="bg-green-50 dark:bg-green-900/20 p-3 rounded-lg">
                    <div className="text-xs text-green-600 dark:text-green-400 mb-1">Tasks Done</div>
                    <div className="text-lg font-bold text-green-900 dark:text-green-100">48</div>
                  </div>
                  <div className="bg-purple-50 dark:bg-purple-900/20 p-3 rounded-lg">
                    <div className="text-xs text-purple-600 dark:text-purple-400 mb-1">Team Members</div>
                    <div className="text-lg font-bold text-purple-900 dark:text-purple-100">8</div>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  <div className="space-y-2">
                    <div className="text-xs font-medium text-gray-600 dark:text-gray-400">To Do</div>
                    <div className="bg-gray-100 dark:bg-gray-800 p-2 rounded text-xs">Design Review</div>
                    <div className="bg-gray-100 dark:bg-gray-800 p-2 rounded text-xs">API Testing</div>
                  </div>
                  <div className="space-y-2">
                    <div className="text-xs font-medium text-gray-600 dark:text-gray-400">In Progress</div>
                    <div className="bg-yellow-100 dark:bg-yellow-900/20 p-2 rounded text-xs">Frontend Dev</div>
                    <div className="bg-yellow-100 dark:bg-yellow-900/20 p-2 rounded text-xs">Database Setup</div>
                  </div>
                  <div className="space-y-2">
                    <div className="text-xs font-medium text-gray-600 dark:text-gray-400">Done</div>
                    <div className="bg-green-100 dark:bg-green-900/20 p-2 rounded text-xs">User Auth</div>
                    <div className="bg-green-100 dark:bg-green-900/20 p-2 rounded text-xs">UI Design</div>
                  </div>
                </div>
              </div>
            </div>
            <div className="text-center">
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-2">
                Complete Project Management Dashboard
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Real-time collaboration, task management, and team coordination in one place
              </p>
            </div>
          </div>
        </div>

        {/* Features Showcase */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-4">
              Key Features
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400">
              Everything you need to manage projects effectively
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {features.map((feature, index) => (
              <div key={feature.title} className="bg-white dark:bg-dark-850 rounded-xl shadow-lg p-8">
                <div className="flex items-center mb-6">
                  <div className="p-3 bg-primary-100 dark:bg-primary-900/20 rounded-lg">
                    <feature.icon className="h-8 w-8 text-primary-600 dark:text-primary-400" />
                  </div>
                  <div className="ml-4">
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
                      {feature.title}
                    </h3>
                  </div>
                </div>
                
                <div className="aspect-video bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-800 to-gray-700 rounded-lg mb-4 overflow-hidden">
                  <Image
                    src={feature.image}
                    alt={`${feature.title} Screenshot`}
                    width={800}
                    height={450}
                    className="w-full h-full object-cover rounded-lg"
                  />
                </div>
                
                <p className="text-gray-600 dark:text-gray-400">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Statistics Section */}
        <div className="mb-20">
          <div className="bg-gradient-to-r from-primary-600 to-primary-700 dark:from-primary-700 dark:to-primary-800 rounded-2xl shadow-xl p-12 text-white">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">
                Trusted by Development Teams
              </h2>
              <p className="text-primary-100 dark:text-primary-200 text-lg">
                Built with modern technologies for maximum productivity
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div>
                <div className="text-4xl font-bold mb-2">99%</div>
                <div className="text-primary-100 dark:text-primary-200">Uptime</div>
              </div>
              <div>
                <div className="text-4xl font-bold mb-2">5k+</div>
                <div className="text-primary-100 dark:text-primary-200">Lines of Code</div>
              </div>
              <div>
                <div className="text-4xl font-bold mb-2">25+</div>
                <div className="text-primary-100 dark:text-primary-200">Components</div>
              </div>
              <div>
                <div className="text-4xl font-bold mb-2">100%</div>
                <div className="text-primary-100 dark:text-primary-200">TypeScript</div>
              </div>
            </div>
          </div>
        </div>

        {/* Technology Stack */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-4">
              Built with Modern Technologies
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400">
              Leveraging the latest tools for performance and scalability
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { name: 'Next.js 14', desc: 'React Framework' },
              { name: 'TypeScript', desc: 'Type Safety' },
              { name: 'Supabase', desc: 'Backend & DB' },
              { name: 'Tailwind CSS', desc: 'Styling' }
            ].map((tech) => (
              <div key={tech.name} className="text-center p-6 bg-white dark:bg-dark-850 rounded-xl shadow-lg">
                <div className="w-16 h-16 bg-primary-100 dark:bg-primary-900/20 rounded-lg mx-auto mb-4 flex items-center justify-center">
                  <CheckCircleIcon className="h-8 w-8 text-primary-600 dark:text-primary-400" />
                </div>
                <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-1">{tech.name}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">{tech.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Live Demo CTA */}
        <div className="text-center bg-white dark:bg-dark-850 rounded-2xl shadow-xl p-12">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-4">
            Ready to Try ProjectFlow?
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 mb-8">
            Experience the power of modern project management. Start exploring the live application.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/auth/signup" className="btn-primary text-lg px-8 py-3 inline-flex items-center">
              Start Free Trial
              <ArrowRightIcon className="ml-2 h-5 w-5" />
            </Link>
            <Link href="/dashboard" className="btn-secondary text-lg px-8 py-3">
              Explore Live Demo
            </Link>
          </div>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-4">
            No credit card required • Full access to all features
          </p>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white dark:bg-dark-850 border-t border-gray-200 dark:border-dark-700 mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center text-gray-600 dark:text-gray-400">
            <p>&copy; 2025 ProjectFlow. Built with Next.js and Supabase.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
