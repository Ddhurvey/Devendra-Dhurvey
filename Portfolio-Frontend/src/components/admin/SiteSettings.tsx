'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { getSettings, updateSettings, uploadImage } from '@/lib/firebase/admin'
import { Loader2, Upload, User, Mail, Phone, MapPin, Save, Globe, Lock } from 'lucide-react'

interface SiteSettings {
  siteName: string
  tagline: string
  bio: string
  email: string
  phone: string
  location: string
  socialLinks: {
    instagram?: string
    linkedin?: string
    github?: string
    twitter?: string
    facebook?: string
  }
  resumeUrl?: string
  smtpSettings: {
    enabled: boolean
    senderEmail: string
    serverHost: string
    serverPort: number
    username: string
    password: string
    securityMode: 'SSL' | 'TLS'
  }
}

export function SiteSettings() {
  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const [resumeFile, setResumeFile] = useState<File | null>(null)
  const [resumePreview, setResumePreview] = useState<string>('')
  
  const [settings, setSettings] = useState<SiteSettings>({
    siteName: 'Portfolio',
    tagline: 'Web Designer & Developer',
    bio: '',
    email: '',
    phone: '',
    location: '',
    socialLinks: {
      instagram: '',
      linkedin: '',
      github: '',
      twitter: '',
      facebook: ''
    },
    resumeUrl: '',
    smtpSettings: {
      enabled: false,
      senderEmail: '',
      serverHost: 'smtp.gmail.com',
      serverPort: 465,
      username: '',
      password: '',
      securityMode: 'SSL'
    }
  })

  useEffect(() => {
    loadSettings()
  }, [])

  const loadSettings = async () => {
    try {
      const data = await getSettings()
      if (data && data.siteSettings) {
        setSettings(data.siteSettings as SiteSettings)
        setResumePreview(data.siteSettings.resumeUrl || '')
      }
    } catch (error) {
      console.error('Failed to load site settings')
    } finally {
      setIsLoading(false)
    }
  }

  const handleResumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setResumeFile(file)
      setResumePreview(file.name)
    }
  }

  const handleSave = async () => {
    setIsSaving(true)
    try {
      let resumeUrl = settings.resumeUrl

      if (resumeFile) {
        resumeUrl = await uploadImage(resumeFile, 'documents')
      }

      await updateSettings({
        siteSettings: {
          ...settings,
          resumeUrl
        }
      })

      alert('Site settings saved successfully!')
      await loadSettings()
    } catch (error) {
      alert('Failed to save site settings')
    } finally {
      setIsSaving(false)
    }
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* General Information */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <User className="w-5 h-5" />
            General Information
          </CardTitle>
          <CardDescription>Basic information about your portfolio site</CardDescription>
        </CardHeader>

        <CardContent className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Site Name *</Label>
              <Input
                required
                value={settings.siteName}
                onChange={(e) => setSettings({...settings, siteName: e.target.value})}
                placeholder="Your Portfolio"
              />
            </div>

            <div className="space-y-2">
              <Label>Tagline *</Label>
              <Input
                required
                value={settings.tagline}
                onChange={(e) => setSettings({...settings, tagline: e.target.value})}
                placeholder="Web Designer & Developer"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label>Bio</Label>
            <Textarea
              value={settings.bio}
              onChange={(e) => setSettings({...settings, bio: e.target.value})}
              placeholder="Tell visitors about yourself..."
              rows={4}
            />
          </div>
        </CardContent>
      </Card>

      {/* Contact Information */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Mail className="w-5 h-5" />
            Contact Information
          </CardTitle>
          <CardDescription>Your contact details for visitors</CardDescription>
        </CardHeader>

        <CardContent className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                Email
              </Label>
              <Input
                type="email"
                value={settings.email}
                onChange={(e) => setSettings({...settings, email: e.target.value})}
                placeholder="your@email.com"
              />
            </div>

            <div className="space-y-2">
              <Label className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                Phone
              </Label>
              <Input
                type="tel"
                value={settings.phone}
                onChange={(e) => setSettings({...settings, phone: e.target.value})}
                placeholder="+1 234 567 8900"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label className="flex items-center gap-2">
              <MapPin className="w-4 h-4" />
              Location
            </Label>
            <Input
              value={settings.location}
              onChange={(e) => setSettings({...settings, location: e.target.value})}
              placeholder="City, Country"
            />
          </div>
        </CardContent>
      </Card>

      {/* Social Links */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Globe className="w-5 h-5" />
            Social Links
          </CardTitle>
          <CardDescription>Your social media profiles</CardDescription>
        </CardHeader>

        <CardContent className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Instagram</Label>
              <Input
                type="url"
                value={settings.socialLinks.instagram}
                onChange={(e) => setSettings({
                  ...settings, 
                  socialLinks: {...settings.socialLinks, instagram: e.target.value}
                })}
                placeholder="https://instagram.com/username"
              />
            </div>

            <div className="space-y-2">
              <Label>LinkedIn</Label>
              <Input
                type="url"
                value={settings.socialLinks.linkedin}
                onChange={(e) => setSettings({
                  ...settings, 
                  socialLinks: {...settings.socialLinks, linkedin: e.target.value}
                })}
                placeholder="https://linkedin.com/in/username"
              />
            </div>

            <div className="space-y-2">
              <Label>GitHub</Label>
              <Input
                type="url"
                value={settings.socialLinks.github}
                onChange={(e) => setSettings({
                  ...settings, 
                  socialLinks: {...settings.socialLinks, github: e.target.value}
                })}
                placeholder="https://github.com/username"
              />
            </div>

            <div className="space-y-2">
              <Label>Twitter</Label>
              <Input
                type="url"
                value={settings.socialLinks.twitter}
                onChange={(e) => setSettings({
                  ...settings, 
                  socialLinks: {...settings.socialLinks, twitter: e.target.value}
                })}
                placeholder="https://twitter.com/username"
              />
            </div>

            <div className="space-y-2">
              <Label>Facebook</Label>
              <Input
                type="url"
                value={settings.socialLinks.facebook}
                onChange={(e) => setSettings({
                  ...settings, 
                  socialLinks: {...settings.socialLinks, facebook: e.target.value}
                })}
                placeholder="https://facebook.com/username"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Resume Upload */}
      <Card>
        <CardHeader>
          <CardTitle>Resume</CardTitle>
          <CardDescription>Upload your resume/CV file</CardDescription>
        </CardHeader>

        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label>Resume File (PDF)</Label>
            <Input
              type="file"
              accept=".pdf,.doc,.docx"
              onChange={handleResumeChange}
            />
            {resumePreview && (
              <p className="text-sm text-muted-foreground">
                Current: {resumePreview}
              </p>
            )}
          </div>
        </CardContent>
      </Card>

      {/* SMTP Settings */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Lock className="w-5 h-5" />
            SMTP Email Settings
          </CardTitle>
          <CardDescription>Configure email notifications (you've already set this up in Firebase)</CardDescription>
        </CardHeader>

        <CardContent className="space-y-4">
          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="smtpEnabled"
              checked={settings.smtpSettings.enabled}
              onChange={(e) => setSettings({
                ...settings,
                smtpSettings: {...settings.smtpSettings, enabled: e.target.checked}
              })}
              className="w-4 h-4"
            />
            <Label htmlFor="smtpEnabled" className="cursor-pointer">Enable SMTP Email</Label>
          </div>

          {settings.smtpSettings.enabled && (
            <>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Sender Email</Label>
                  <Input
                    type="email"
                    value={settings.smtpSettings.senderEmail}
                    onChange={(e) => setSettings({
                      ...settings,
                      smtpSettings: {...settings.smtpSettings, senderEmail: e.target.value}
                    })}
                    placeholder="devendradhur85@gmail.com"
                  />
                </div>

                <div className="space-y-2">
                  <Label>SMTP Server</Label>
                  <Input
                    value={settings.smtpSettings.serverHost}
                    onChange={(e) => setSettings({
                      ...settings,
                      smtpSettings: {...settings.smtpSettings, serverHost: e.target.value}
                    })}
                    placeholder="smtp.gmail.com"
                  />
                </div>

                <div className="space-y-2">
                  <Label>Port</Label>
                  <Input
                    type="number"
                    value={settings.smtpSettings.serverPort}
                    onChange={(e) => setSettings({
                      ...settings,
                      smtpSettings: {...settings.smtpSettings, serverPort: parseInt(e.target.value)}
                    })}
                    placeholder="465"
                  />
                </div>

                <div className="space-y-2">
                  <Label>Security Mode</Label>
                  <Select 
                    value={settings.smtpSettings.securityMode} 
                    onValueChange={(value: 'SSL' | 'TLS') => setSettings({
                      ...settings,
                      smtpSettings: {...settings.smtpSettings, securityMode: value}
                    })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="SSL">SSL</SelectItem>
                      <SelectItem value="TLS">TLS</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>Username</Label>
                  <Input
                    value={settings.smtpSettings.username}
                    onChange={(e) => setSettings({
                      ...settings,
                      smtpSettings: {...settings.smtpSettings, username: e.target.value}
                    })}
                    placeholder="dhurvevdd750@gmail.com"
                  />
                </div>

                <div className="space-y-2">
                  <Label>Password</Label>
                  <Input
                    type="password"
                    value={settings.smtpSettings.password}
                    onChange={(e) => setSettings({
                      ...settings,
                      smtpSettings: {...settings.smtpSettings, password: e.target.value}
                    })}
                    placeholder="••••••••"
                  />
                </div>
              </div>

              <div className="bg-blue-50 dark:bg-blue-950 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
                <p className="text-sm text-blue-800 dark:text-blue-200">
                  <strong>Note:</strong> You mentioned you've already configured SMTP in Firebase. 
                  These settings are stored here for reference and can be used in future email functionality.
                </p>
              </div>
            </>
          )}
        </CardContent>
      </Card>

      {/* Save Button */}
      <div className="flex justify-end">
        <Button onClick={handleSave} disabled={isSaving} size="lg">
          {isSaving ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              Saving...
            </>
          ) : (
            <>
              <Save className="w-4 h-4 mr-2" />
              Save All Settings
            </>
          )}
        </Button>
      </div>
    </div>
  )
}
