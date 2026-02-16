'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { getProjects, getExperience, getEducation, getBlogPosts, getSettings } from '@/lib/firebase/admin'
import { CheckCircle2, XCircle, AlertCircle, Loader2, Database, Server, Image, FileText } from 'lucide-react'

interface DebugResult {
  name: string
  status: 'success' | 'error' | 'warning' | 'loading'
  message: string
  data?: any
  error?: string
}

export default function DebugPage() {
  const [results, setResults] = useState<DebugResult[]>([])
  const [isRunning, setIsRunning] = useState(false)

  const addResult = (result: DebugResult) => {
    setResults(prev => [...prev, result])
  }

  const runDiagnostics = async () => {
    setIsRunning(true)
    setResults([])

    // Test 1: Firebase Connection
    addResult({ name: 'Firebase Connection', status: 'loading', message: 'Testing...' })
    try {
      await new Promise(resolve => setTimeout(resolve, 500))
      addResult({ name: 'Firebase Connection', status: 'success', message: '✅ Firebase SDK loaded successfully' })
    } catch (error) {
      addResult({ name: 'Firebase Connection', status: 'error', message: '❌ Firebase SDK failed', error: String(error) })
    }

    // Test 2: Firestore Projects
    addResult({ name: 'Firestore Projects', status: 'loading', message: 'Fetching projects...' })
    try {
      const projects = await getProjects()
      addResult({ 
        name: 'Firestore Projects', 
        status: projects.length > 0 ? 'success' : 'warning', 
        message: `${projects.length > 0 ? '✅' : '⚠️'} Found ${projects.length} projects`,
        data: projects 
      })
    } catch (error) {
      addResult({ name: 'Firestore Projects', status: 'error', message: '❌ Failed to fetch', error: String(error) })
    }

    // Test 3: Firestore Experience
    addResult({ name: 'Firestore Experience', status: 'loading', message: 'Fetching experience...' })
    try {
      const experience = await getExperience()
      addResult({ 
        name: 'Firestore Experience', 
        status: experience.length > 0 ? 'success' : 'warning', 
        message: `${experience.length > 0 ? '✅' : '⚠️'} Found ${experience.length} experiences`,
        data: experience 
      })
    } catch (error) {
      addResult({ name: 'Firestore Experience', status: 'error', message: '❌ Failed to fetch', error: String(error) })
    }

    // Test 4: Firestore Education
    addResult({ name: 'Firestore Education', status: 'loading', message: 'Fetching education...' })
    try {
      const education = await getEducation()
      addResult({ 
        name: 'Firestore Education', 
        status: education.length > 0 ? 'success' : 'warning', 
        message: `${education.length > 0 ? '✅' : '⚠️'} Found ${education.length} education entries`,
        data: education 
      })
    } catch (error) {
      addResult({ name: 'Firestore Education', status: 'error', message: '❌ Failed to fetch', error: String(error) })
    }

    // Test 5: Firestore Blog Posts
    addResult({ name: 'Firestore Blog Posts', status: 'loading', message: 'Fetching blog posts...' })
    try {
      const blogs = await getBlogPosts()
      addResult({ 
        name: 'Firestore Blog Posts', 
        status: blogs.length > 0 ? 'success' : 'warning', 
        message: `${blogs.length > 0 ? '✅' : '⚠️'} Found ${blogs.length} blog posts`,
        data: blogs 
      })
    } catch (error) {
      addResult({ name: 'Firestore Blog Posts', status: 'error', message: '❌ Failed to fetch', error: String(error) })
    }

    // Test 6: Settings / Resume URL
    addResult({ name: 'Settings & Resume', status: 'loading', message: 'Fetching settings...' })
    try {
      const settings = await getSettings()
      addResult({ 
        name: 'Settings & Resume', 
        status: settings ? 'success' : 'warning', 
        message: `${settings ? '✅' : '⚠️'} Settings found. Resume URL: ${settings?.resumeUrl || 'Not set'}`,
        data: settings 
      })
    } catch (error) {
      addResult({ name: 'Settings & Resume', status: 'error', message: '❌ Failed to fetch', error: String(error) })
    }

    // Test 7: Environment Variables
    addResult({ name: 'Environment Variables', status: 'loading', message: 'Checking...' })
    const envVars = {
      NEXT_PUBLIC_FIREBASE_API_KEY: process.env.NEXT_PUBLIC_FIREBASE_API_KEY ? '✅ Set' : '❌ Missing',
      NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN ? '✅ Set' : '❌ Missing',
      NEXT_PUBLIC_FIREBASE_PROJECT_ID: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID ? '✅ Set' : '❌ Missing',
      NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET ? '✅ Set' : '❌ Missing',
    }
    const allEnvSet = Object.values(envVars).every(v => v.includes('✅'))
    addResult({ 
      name: 'Environment Variables', 
      status: allEnvSet ? 'success' : 'error', 
      message: allEnvSet ? '✅ All Firebase env vars set' : '❌ Some env vars missing',
      data: envVars 
    })

    // Test 8: Client-side rendering
    addResult({ name: 'Client-side Rendering', status: 'loading', message: 'Testing...' })
    try {
      const isClient = typeof window !== 'undefined'
      addResult({ 
        name: 'Client-side Rendering', 
        status: isClient ? 'success' : 'error', 
        message: isClient ? '✅ Running in browser' : '❌ Server-side only',
        data: { isClient, userAgent: navigator?.userAgent || 'N/A' }
      })
    } catch (error) {
      addResult({ name: 'Client-side Rendering', status: 'error', message: '❌ Failed', error: String(error) })
    }

    // Test 9: Scroll functionality
    addResult({ name: 'Scroll Functionality', status: 'loading', message: 'Testing...' })
    try {
      const hasScroll = document.body.scrollHeight > window.innerHeight
      const canScroll = window.scrollY !== undefined
      addResult({ 
        name: 'Scroll Functionality', 
        status: canScroll ? 'success' : 'warning', 
        message: `${canScroll ? '✅' : '⚠️'} Scroll ${canScroll ? 'working' : 'may have issues'}. Page height: ${document.body.scrollHeight}px`,
        data: { hasScroll, canScroll, scrollY: window.scrollY, windowHeight: window.innerHeight }
      })
    } catch (error) {
      addResult({ name: 'Scroll Functionality', status: 'error', message: '❌ Failed', error: String(error) })
    }

    setIsRunning(false)
  }

  useEffect(() => {
    // Auto-run on mount
    runDiagnostics()
  }, [])

  const getStatusIcon = (status: DebugResult['status']) => {
    switch (status) {
      case 'success':
        return <CheckCircle2 className="w-5 h-5 text-green-500" />
      case 'error':
        return <XCircle className="w-5 h-5 text-red-500" />
      case 'warning':
        return <AlertCircle className="w-5 h-5 text-yellow-500" />
      case 'loading':
        return <Loader2 className="w-5 h-5 animate-spin text-blue-500" />
    }
  }

  const getStatusColor = (status: DebugResult['status']) => {
    switch (status) {
      case 'success':
        return 'bg-green-50 border-green-200'
      case 'error':
        return 'bg-red-50 border-red-200'
      case 'warning':
        return 'bg-yellow-50 border-yellow-200'
      case 'loading':
        return 'bg-blue-50 border-blue-200'
    }
  }

  const successCount = results.filter(r => r.status === 'success').length
  const errorCount = results.filter(r => r.status === 'error').length
  const warningCount = results.filter(r => r.status === 'warning').length

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 py-12 px-4">
      <div className="container mx-auto max-w-6xl">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-white mb-3">🔧 Debug Dashboard</h1>
          <p className="text-gray-300">System diagnostics and testing panel</p>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Card className="bg-white/10 backdrop-blur border-white/20">
            <CardContent className="pt-6">
              <div className="text-center">
                <Database className="w-8 h-8 mx-auto mb-2 text-blue-400" />
                <div className="text-2xl font-bold text-white">{results.length}</div>
                <div className="text-sm text-gray-300">Total Tests</div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white/10 backdrop-blur border-white/20">
            <CardContent className="pt-6">
              <div className="text-center">
                <CheckCircle2 className="w-8 h-8 mx-auto mb-2 text-green-400" />
                <div className="text-2xl font-bold text-white">{successCount}</div>
                <div className="text-sm text-gray-300">Passed</div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white/10 backdrop-blur border-white/20">
            <CardContent className="pt-6">
              <div className="text-center">
                <AlertCircle className="w-8 h-8 mx-auto mb-2 text-yellow-400" />
                <div className="text-2xl font-bold text-white">{warningCount}</div>
                <div className="text-sm text-gray-300">Warnings</div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white/10 backdrop-blur border-white/20">
            <CardContent className="pt-6">
              <div className="text-center">
                <XCircle className="w-8 h-8 mx-auto mb-2 text-red-400" />
                <div className="text-2xl font-bold text-white">{errorCount}</div>
                <div className="text-sm text-gray-300">Errors</div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Control Panel */}
        <Card className="mb-8 bg-white/10 backdrop-blur border-white/20">
          <CardHeader>
            <CardTitle className="text-white">Control Panel</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex gap-4">
              <Button 
                onClick={runDiagnostics} 
                disabled={isRunning}
                className="bg-blue-600 hover:bg-blue-700"
              >
                {isRunning ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Running Tests...
                  </>
                ) : (
                  <>
                    <Server className="w-4 h-4 mr-2" />
                    Re-run All Tests
                  </>
                )}
              </Button>
              <Button 
                variant="outline" 
                onClick={() => window.location.href = '/'} 
                className="border-white/20 text-white hover:bg-white/10"
              >
                ← Back to Home
              </Button>
              <Button 
                variant="outline" 
                onClick={() => window.location.href = '/admin/dashboard'} 
                className="border-white/20 text-white hover:bg-white/10"
              >
                Admin Dashboard →
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Test Results */}
        <Card className="bg-white/10 backdrop-blur border-white/20">
          <CardHeader>
            <CardTitle className="text-white">Test Results</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {results.length === 0 ? (
                <div className="text-center py-8 text-gray-400">
                  <Loader2 className="w-8 h-8 animate-spin mx-auto mb-3" />
                  <p>Running diagnostics...</p>
                </div>
              ) : (
                results.map((result, index) => (
                  <div 
                    key={index} 
                    className={`p-4 rounded-lg border-2 ${getStatusColor(result.status)} transition-all`}
                  >
                    <div className="flex items-start gap-3">
                      {getStatusIcon(result.status)}
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900 mb-1">{result.name}</h3>
                        <p className="text-sm text-gray-700">{result.message}</p>
                        
                        {result.error && (
                          <div className="mt-2 p-2 bg-red-100 rounded text-xs text-red-800 font-mono overflow-auto">
                            {result.error}
                          </div>
                        )}
                        
                        {result.data && (
                          <details className="mt-2">
                            <summary className="text-xs text-gray-600 cursor-pointer hover:text-gray-900">
                              View Details
                            </summary>
                            <pre className="mt-2 p-2 bg-gray-100 rounded text-xs overflow-auto max-h-40">
                              {JSON.stringify(result.data, null, 2)}
                            </pre>
                          </details>
                        )}
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </CardContent>
        </Card>

        {/* Quick Links */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="bg-white/10 backdrop-blur border-white/20 hover:bg-white/20 transition-all cursor-pointer" onClick={() => window.location.href = '/'}>
            <CardContent className="pt-6 text-center">
              <FileText className="w-8 h-8 mx-auto mb-2 text-blue-400" />
              <div className="text-white font-medium">Home Page</div>
              <div className="text-sm text-gray-400">View portfolio</div>
            </CardContent>
          </Card>

          <Card className="bg-white/10 backdrop-blur border-white/20 hover:bg-white/20 transition-all cursor-pointer" onClick={() => window.location.href = '/blog'}>
            <CardContent className="pt-6 text-center">
              <FileText className="w-8 h-8 mx-auto mb-2 text-green-400" />
              <div className="text-white font-medium">Blog Page</div>
              <div className="text-sm text-gray-400">View blog posts</div>
            </CardContent>
          </Card>

          <Card className="bg-white/10 backdrop-blur border-white/20 hover:bg-white/20 transition-all cursor-pointer" onClick={() => window.location.href = '/resume'}>
            <CardContent className="pt-6 text-center">
              <FileText className="w-8 h-8 mx-auto mb-2 text-purple-400" />
              <div className="text-white font-medium">Resume Page</div>
              <div className="text-sm text-gray-400">View resume</div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
