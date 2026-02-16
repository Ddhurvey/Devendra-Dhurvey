'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { getSettings, updateSettings, uploadImage } from '@/lib/firebase/admin'
import { Loader2, Upload, Palette, Type } from 'lucide-react'

interface DesignSettings {
  siteLogo?: string
  favicon?: string
  primaryColor: string
  secondaryColor: string
  accentColor: string
  fontHeading: string
  fontBody: string
  borderRadius: string
  theme: 'light' | 'dark' | 'system'
}

export function DesignSettings() {
  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const [logoFile, setLogoFile] = useState<File | null>(null)
  const [logoPreview, setLogoPreview] = useState<string>('')
  const [faviconFile, setFaviconFile] = useState<File | null>(null)
  const [faviconPreview, setFaviconPreview] = useState<string>('')
  
  const [settings, setSettings] = useState<DesignSettings>({
    siteLogo: '',
    favicon: '',
    primaryColor: '#3b82f6',
    secondaryColor: '#8b5cf6',
    accentColor: '#10b981',
    fontHeading: 'Inter',
    fontBody: 'Inter',
    borderRadius: 'md',
    theme: 'system'
  })

  const fonts = [
    'Inter', 'Roboto', 'Open Sans', 'Lato', 'Montserrat', 
    'Poppins', 'Playfair Display', 'Merriweather', 'Ubuntu', 'Nunito'
  ]

  const borderRadiusOptions = [
    { value: 'none', label: 'None (0px)' },
    { value: 'sm', label: 'Small (4px)' },
    { value: 'md', label: 'Medium (8px)' },
    { value: 'lg', label: 'Large (12px)' },
    { value: 'xl', label: 'Extra Large (16px)' },
    { value: '2xl', label: '2X Large (24px)' },
    { value: 'full', label: 'Full (9999px)' }
  ]

  useEffect(() => {
    loadSettings()
  }, [])

  const loadSettings = async () => {
    try {
      const data = await getSettings()
      if (data && data.designSettings) {
        setSettings(data.designSettings as DesignSettings)
        setLogoPreview(data.designSettings.siteLogo || '')
        setFaviconPreview(data.designSettings.favicon || '')
      }
    } catch (error) {
      console.error('Failed to load design settings')
    } finally {
      setIsLoading(false)
    }
  }

  const handleLogoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setLogoFile(file)
      setLogoPreview(URL.createObjectURL(file))
    }
  }

  const handleFaviconChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setFaviconFile(file)
      setFaviconPreview(URL.createObjectURL(file))
    }
  }

  const handleSave = async () => {
    setIsSaving(true)
    try {
      let logoUrl = settings.siteLogo
      let faviconUrl = settings.favicon

      if (logoFile) {
        logoUrl = await uploadImage(logoFile, 'site-assets')
      }

      if (faviconFile) {
        faviconUrl = await uploadImage(faviconFile, 'site-assets')
      }

      await updateSettings({
        designSettings: {
          ...settings,
          siteLogo: logoUrl,
          favicon: faviconUrl
        }
      })

      alert('Design settings saved successfully!')
      await loadSettings()
    } catch (error) {
      alert('Failed to save design settings')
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
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Palette className="w-5 h-5" />
          Design Settings
        </CardTitle>
        <CardDescription>Customize your site's appearance and branding</CardDescription>
      </CardHeader>

      <CardContent className="space-y-6">
        {/* Logo & Favicon */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold">Logo & Favicon</h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label>Site Logo</Label>
              <div className="flex flex-col gap-3">
                <Input
                  type="file"
                  accept="image/*"
                  onChange={handleLogoChange}
                />
                {logoPreview && (
                  <div className="border rounded p-4 bg-muted">
                    <img src={logoPreview} alt="Logo preview" className="max-h-20 object-contain" />
                  </div>
                )}
              </div>
            </div>

            <div className="space-y-2">
              <Label>Favicon</Label>
              <div className="flex flex-col gap-3">
                <Input
                  type="file"
                  accept="image/x-icon,image/png,image/svg+xml"
                  onChange={handleFaviconChange}
                />
                {faviconPreview && (
                  <div className="border rounded p-4 bg-muted">
                    <img src={faviconPreview} alt="Favicon preview" className="w-8 h-8 object-contain" />
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Colors */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold flex items-center gap-2">
            <Palette className="w-5 h-5" />
            Color Scheme
          </h3>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label>Primary Color</Label>
              <div className="flex gap-2">
                <Input
                  type="color"
                  value={settings.primaryColor}
                  onChange={(e) => setSettings({...settings, primaryColor: e.target.value})}
                  className="w-16 h-10"
                />
                <Input
                  type="text"
                  value={settings.primaryColor}
                  onChange={(e) => setSettings({...settings, primaryColor: e.target.value})}
                  placeholder="#3b82f6"
                  className="flex-1"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label>Secondary Color</Label>
              <div className="flex gap-2">
                <Input
                  type="color"
                  value={settings.secondaryColor}
                  onChange={(e) => setSettings({...settings, secondaryColor: e.target.value})}
                  className="w-16 h-10"
                />
                <Input
                  type="text"
                  value={settings.secondaryColor}
                  onChange={(e) => setSettings({...settings, secondaryColor: e.target.value})}
                  placeholder="#8b5cf6"
                  className="flex-1"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label>Accent Color</Label>
              <div className="flex gap-2">
                <Input
                  type="color"
                  value={settings.accentColor}
                  onChange={(e) => setSettings({...settings, accentColor: e.target.value})}
                  className="w-16 h-10"
                />
                <Input
                  type="text"
                  value={settings.accentColor}
                  onChange={(e) => setSettings({...settings, accentColor: e.target.value})}
                  placeholder="#10b981"
                  className="flex-1"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Typography */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold flex items-center gap-2">
            <Type className="w-5 h-5" />
            Typography
          </h3>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Heading Font</Label>
              <Select value={settings.fontHeading} onValueChange={(value) => setSettings({...settings, fontHeading: value})}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {fonts.map(font => (
                    <SelectItem key={font} value={font}>
                      <span style={{ fontFamily: font }}>{font}</span>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Body Font</Label>
              <Select value={settings.fontBody} onValueChange={(value) => setSettings({...settings, fontBody: value})}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {fonts.map(font => (
                    <SelectItem key={font} value={font}>
                      <span style={{ fontFamily: font }}>{font}</span>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        {/* Border Radius & Theme */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold">Other Settings</h3>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Border Radius</Label>
              <Select value={settings.borderRadius} onValueChange={(value) => setSettings({...settings, borderRadius: value})}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {borderRadiusOptions.map(option => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Theme</Label>
              <Select value={settings.theme} onValueChange={(value: any) => setSettings({...settings, theme: value})}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="light">Light</SelectItem>
                  <SelectItem value="dark">Dark</SelectItem>
                  <SelectItem value="system">System</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        {/* Preview */}
        <div className="space-y-4 border-t pt-6">
          <h3 className="text-lg font-semibold">Preview</h3>
          <div className="p-6 border rounded-lg" style={{
            backgroundColor: settings.theme === 'dark' ? '#1f2937' : '#ffffff',
            color: settings.theme === 'dark' ? '#f3f4f6' : '#1f2937'
          }}>
            <h1 style={{ 
              fontFamily: settings.fontHeading, 
              color: settings.primaryColor,
              fontSize: '2rem',
              marginBottom: '0.5rem'
            }}>
              Sample Heading
            </h1>
            <p style={{ 
              fontFamily: settings.fontBody,
              marginBottom: '1rem'
            }}>
              This is sample body text to preview your typography settings.
            </p>
            <button style={{
              backgroundColor: settings.primaryColor,
              color: 'white',
              padding: '0.5rem 1rem',
              borderRadius: settings.borderRadius === 'none' ? '0px' : 
                            settings.borderRadius === 'sm' ? '4px' :
                            settings.borderRadius === 'md' ? '8px' :
                            settings.borderRadius === 'lg' ? '12px' :
                            settings.borderRadius === 'xl' ? '16px' :
                            settings.borderRadius === '2xl' ? '24px' : '9999px',
              border: 'none',
              cursor: 'pointer',
              fontFamily: settings.fontBody
            }}>
              Primary Button
            </button>
          </div>
        </div>

        {/* Save Button */}
        <div className="flex justify-end pt-4">
          <Button onClick={handleSave} disabled={isSaving}>
            {isSaving ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Saving...
              </>
            ) : (
              <>
                <Upload className="w-4 h-4 mr-2" />
                Save Design Settings
              </>
            )}
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
