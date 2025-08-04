'use client'

import { useState, useEffect } from 'react'
import { useAuth } from '@/contexts/AuthContext'
import { useTheme } from '@/contexts/ThemeContext'
import { supabase } from '@/lib/supabase'
import Card from '@/components/ui/Card'
import Button from '@/components/ui/Button'
import Input from '@/components/ui/Input'
import { UserIcon, SunIcon, MoonIcon } from '@heroicons/react/24/outline'
import toast from 'react-hot-toast'

export default function SettingsPage() {
  const { user, profile, refreshProfile } = useAuth()
  const { theme, setTheme } = useTheme()
  const [loading, setLoading] = useState(false)
  const [profileData, setProfileData] = useState({
    full_name: profile?.full_name || '',
    email: profile?.email || user?.email || '',
  })

  useEffect(() => {
    if (profile) {
      setProfileData({
        full_name: profile.full_name || '',
        email: profile.email || user?.email || '',
      })
    }
  }, [profile, user])

  const handleProfileUpdate = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!user) return

    setLoading(true)
    try {
      const { error } = await supabase
        .from('profiles')
        .update({
          full_name: profileData.full_name,
          email: profileData.email,
        })
        .eq('id', user.id)

      if (error) {
        toast.error('Failed to update profile')
        return
      }

      await refreshProfile()
      toast.success('Profile updated successfully!')
    } catch (error) {
      toast.error('An unexpected error occurred')
    } finally {
      setLoading(false)
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setProfileData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }))
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Settings</h1>
        <p className="text-gray-600 dark:text-gray-400">Manage your account settings and preferences</p>
      </div>

      {/* Settings Content */}
      <div className="max-w-2xl">
        {/* Profile Settings */}
        <Card>
          <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">Profile Information</h2>
          <form onSubmit={handleProfileUpdate} className="space-y-4">
            <Input
              label="Full Name"
              name="full_name"
              value={profileData.full_name}
              onChange={handleChange}
              placeholder="Enter your full name"
            />
            <Input
              label="Email Address"
              name="email"
              type="email"
              value={profileData.email}
              onChange={handleChange}
              placeholder="Enter your email"
            />
            <div className="flex justify-end">
              <Button type="submit" loading={loading}>
                Save Changes
              </Button>
            </div>
          </form>
        </Card>

        {/* Theme Settings */}
        <Card>
          <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">Appearance</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                Theme Preference
              </label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setTheme('light')}
                  className={`flex items-center justify-center p-4 border-2 rounded-lg transition-all ${
                    theme === 'light'
                      ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20'
                      : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
                  }`}
                >
                  <SunIcon className="h-6 w-6 text-yellow-500 mr-3" />
                  <div className="text-left">
                    <div className="font-medium text-gray-900 dark:text-gray-100">Light</div>
                    <div className="text-sm text-gray-500 dark:text-gray-400">Clean and bright</div>
                  </div>
                  {theme === 'light' && (
                    <div className="ml-auto">
                      <div className="h-2 w-2 bg-primary-500 rounded-full"></div>
                    </div>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => setTheme('dark')}
                  className={`flex items-center justify-center p-4 border-2 rounded-lg transition-all ${
                    theme === 'dark'
                      ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20'
                      : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
                  }`}
                >
                  <MoonIcon className="h-6 w-6 text-blue-500 mr-3" />
                  <div className="text-left">
                    <div className="font-medium text-gray-900 dark:text-gray-100">Dark</div>
                    <div className="text-sm text-gray-500 dark:text-gray-400">Easy on the eyes</div>
                  </div>
                  {theme === 'dark' && (
                    <div className="ml-auto">
                      <div className="h-2 w-2 bg-primary-500 rounded-full"></div>
                    </div>
                  )}
                </button>
              </div>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Choose your preferred theme. Your selection will be saved and applied across all pages.
            </p>
          </div>
        </Card>
      </div>
    </div>
  )
}
