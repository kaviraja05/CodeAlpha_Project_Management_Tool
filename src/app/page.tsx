import Link from 'next/link'
import { ArrowRightIcon, CheckCircleIcon, UsersIcon, ChatBubbleLeftRightIcon, BellIcon } from '@heroicons/react/24/outline'

export default function HomePage() {
  const features = [
    {
      icon: CheckCircleIcon,
      title: 'Task Management',
      description: 'Create, assign, and track tasks with intuitive drag-and-drop boards.'
    },
    {
      icon: UsersIcon,
      title: 'Team Collaboration',
      description: 'Work together seamlessly with real-time updates and team workspaces.'
    },
    {
      icon: ChatBubbleLeftRightIcon,
      title: 'Communication',
      description: 'Comment on tasks, mention team members, and keep discussions organized.'
    },
    {
      icon: BellIcon,
      title: 'Real-time Notifications',
      description: 'Stay updated with instant notifications for task changes and mentions.'
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-secondary-100">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-primary-600">ProjectFlow</h1>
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
        <div className="text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Manage Projects
            <span className="text-primary-600 block">Like a Pro</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Streamline your team's workflow with our intuitive project management tool. 
            Create boards, assign tasks, and collaborate in real-time.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/auth/signup" className="btn-primary text-lg px-8 py-3 inline-flex items-center">
              Start Free Trial
              <ArrowRightIcon className="ml-2 h-5 w-5" />
            </Link>
            <Link href="/demo" className="btn-secondary text-lg px-8 py-3">
              View Demo
            </Link>
          </div>
        </div>

        {/* Features Grid */}
        <div className="mt-24 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="card text-center hover:shadow-lg transition-shadow duration-300">
              <feature.icon className="h-12 w-12 text-primary-600 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-24 text-center">
          <div className="card max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Ready to boost your team's productivity?
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              Join thousands of teams already using ProjectFlow to manage their projects efficiently.
            </p>
            <Link href="/auth/signup" className="btn-primary text-lg px-8 py-3 inline-flex items-center">
              Get Started Today
              <ArrowRightIcon className="ml-2 h-5 w-5" />
            </Link>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center text-gray-600">
            <p>&copy; 2025 ProjectFlow. Built with Next.js and Supabase.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
