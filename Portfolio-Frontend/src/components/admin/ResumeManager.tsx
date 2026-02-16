'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { getSettings, updateSettings } from '@/lib/firebase/admin'
import { Upload, Loader2, FileText, Download, ExternalLink, Check, X } from 'lucide-react'
import { useToast } from '@/hooks/use-toast'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

export function ResumeManager() {
  const [resumeUrl, setResumeUrl] = useState('')
  const [resumeUrlInput, setResumeUrlInput] = useState('')
  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const { toast } = useToast()

  useEffect(() => {
    loadResumeUrl()
  }, [])

  const loadResumeUrl = async () => {
    try {
      const settings = await getSettings()
      if (settings?.resumeUrl) {
        setResumeUrl(settings.resumeUrl)
        setResumeUrlInput(settings.resumeUrl)
      }
    } catch (error) {
      toast({
        title: "❌ Error",
        description: "Failed to load resume URL",
        variant: "destructive"
      })
    } finally {
      setIsLoading(false)
    }
  }

  const handleSave = async () => {
    if (!resumeUrlInput.trim()) {
      toast({
        title: "⚠️ Warning",
        description: "Please enter a valid URL",
        variant: "destructive"
      })
      return
    }

    setIsSaving(true)
    try {
      await updateSettings({ resumeUrl: resumeUrlInput })
      setResumeUrl(resumeUrlInput)
      toast({
        title: "✅ Saved",
        description: "Resume URL updated successfully",
      })
    } catch (error) {
      toast({
        title: "❌ Error",
        description: "Failed to save resume URL",
        variant: "destructive"
      })
    } finally {
      setIsSaving(false)
    }
  }

  const handleRemove = async () => {
    setIsSaving(true)
    try {
      await updateSettings({ resumeUrl: '' })
      setResumeUrl('')
      setResumeUrlInput('')
      toast({
        title: "✅ Removed",
        description: "Resume URL removed successfully",
      })
    } catch (error) {
      toast({
        title: "❌ Error",
        description: "Failed to remove resume URL",
        variant: "destructive"
      })
    } finally {
      setIsSaving(false)
    }
  }

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center py-12 space-y-4">
        <Loader2 className="w-12 h-12 animate-spin text-primary" />
        <p className="text-muted-foreground">Loading resume settings...</p>
      </div>
    )
  }

  return (
    <Card className="shadow-lg">
      <CardHeader>
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
            <FileText className="w-6 h-6 text-primary" />
          </div>
          <div>
            <CardTitle className="text-2xl">Resume Management</CardTitle>
            <CardDescription className="mt-1">
              Manage your resume URL (PDF or Google Drive link)
            </CardDescription>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-6">
        {/* Current Resume */}
        {resumeUrl && (
          <Card className="bg-muted/50 border-2">
            <CardContent className="pt-6">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-4 flex-1">
                  <div className="w-16 h-16 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <FileText className="w-8 h-8 text-primary" />
                  </div>
                  <div className="space-y-2 flex-1">
                    <h3 className="font-semibold text-lg">Current Resume</h3>
                    <p className="text-sm text-muted-foreground break-all">
                      {resumeUrl}
                    </p>
                    <div className="flex flex-wrap gap-2 pt-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => window.open(resumeUrl, '_blank')}
                      >
                        <ExternalLink className="w-4 h-4 mr-2" />
                        Open
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => {
                          const link = document.createElement('a')
                          link.href = resumeUrl
                          link.download = 'resume.pdf'
                          link.click()
                        }}
                      >
                        <Download className="w-4 h-4 mr-2" />
                        Download
                      </Button>
                      <Button
                        size="sm"
                        variant="destructive"
                        onClick={handleRemove}
                        disabled={isSaving}
                      >
                        <X className="w-4 h-4 mr-2" />
                        Remove
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Update Resume URL */}
        <Card className="border-2">
          <CardContent className="pt-6 space-y-4">
            <div>
              <h3 className="font-semibold text-lg mb-4">
                {resumeUrl ? 'Update Resume URL' : 'Add Resume URL'}
              </h3>
              
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label className="text-base">Resume URL *</Label>
                  <Input
                    type="url"
                    placeholder="https://drive.google.com/file/d/... or https://example.com/resume.pdf"
                    value={resumeUrlInput}
                    onChange={(e) => setResumeUrlInput(e.target.value)}
                    className="h-11"
                  />
                  <p className="text-xs text-muted-foreground">
                    Enter a direct link to your resume (Google Drive, Dropbox, or any PDF URL)
                  </p>
                </div>

                <div className="bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4 space-y-2">
                  <h4 className="font-semibold text-sm flex items-center gap-2">
                    <ExternalLink className="w-4 h-4" />
                    Google Drive Instructions:
                  </h4>
                  <ol className="text-xs space-y-1 list-decimal list-inside text-muted-foreground">
                    <li>Upload your resume to Google Drive</li>
                    <li>Right-click → Share → Anyone with the link can view</li>
                    <li>Copy the shareable link</li>
                    <li>Paste it here</li>
                  </ol>
                </div>

                <Button
                  onClick={handleSave}
                  disabled={isSaving || !resumeUrlInput.trim()}
                  className="w-full h-11"
                >
                  {isSaving ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Saving...
                    </>
                  ) : (
                    <>
                      <Check className="w-4 h-4 mr-2" />
                      {resumeUrl ? 'Update Resume URL' : 'Save Resume URL'}
                    </>
                  )}
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Preview */}
        {resumeUrlInput && resumeUrlInput.includes('drive.google.com') && (
          <Card>
            <CardContent className="pt-6">
              <h3 className="font-semibold mb-4">Preview (Google Drive)</h3>
              <div className="w-full h-[600px] border-2 rounded-lg overflow-hidden">
                <iframe
                  src={resumeUrlInput.replace('/view', '/preview')}
                  className="w-full h-full"
                  title="Resume Preview"
                />
              </div>
            </CardContent>
          </Card>
        )}
      </CardContent>
    </Card>
  )
}
