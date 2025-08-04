'use client'

import { useState } from 'react'
import { useAuth } from '@/contexts/AuthContext'
import { supabase } from '@/lib/supabase'
import Button from '@/components/ui/Button'

export default function TestDBPage() {
  const { user } = useAuth()
  const [results, setResults] = useState<any>(null)
  const [loading, setLoading] = useState(false)

  const testQueries = async () => {
    if (!user) return
    
    setLoading(true)
    const testResults: any = {}

    try {
      // Test 1: Check user profile
      const { data: profile, error: profileError } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', user.id)
        .single()

      testResults.profile = { data: profile, error: profileError }

      // Test 2: Check projects table access
      const { data: projects, error: projectsError } = await supabase
        .from('projects')
        .select('*')
        .limit(5)

      testResults.projects = { data: projects, error: projectsError }

      // Test 3: Check project_members table
      const { data: members, error: membersError } = await supabase
        .from('project_members')
        .select('*')
        .eq('user_id', user.id)

      testResults.members = { data: members, error: membersError }

      // Test 4: Try to create a test project
      const { data: testProject, error: createError } = await supabase
        .from('projects')
        .insert([
          {
            name: 'Test Project',
            description: 'This is a test project',
            owner_id: user.id,
          }
        ])
        .select()
        .single()

      testResults.createProject = { data: testProject, error: createError }

      // Test 5: If project created, add user as member
      if (testProject && !createError) {
        const { data: memberData, error: memberError } = await supabase
          .from('project_members')
          .insert([
            {
              project_id: testProject.id,
              user_id: user.id,
              role: 'owner',
            }
          ])
          .select()

        testResults.createMember = { data: memberData, error: memberError }

        // Clean up - delete test project
        await supabase.from('projects').delete().eq('id', testProject.id)
      }

      setResults(testResults)
    } catch (error) {
      testResults.generalError = error
      setResults(testResults)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">Database Connection Test</h1>
      
      <Button onClick={testQueries} loading={loading} className="mb-6">
        Run Database Tests
      </Button>

      {results && (
        <div className="space-y-4">
          <h2 className="text-lg font-semibold">Test Results:</h2>
          <pre className="bg-gray-100 p-4 rounded-lg overflow-auto text-sm">
            {JSON.stringify(results, null, 2)}
          </pre>
        </div>
      )}
    </div>
  )
}
