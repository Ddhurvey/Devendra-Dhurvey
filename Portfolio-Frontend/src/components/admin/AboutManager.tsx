'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Loader2, Upload, User, Mail, Phone, MapPin, Link as LinkIcon, Github, Linkedin, Twitter, Briefcase, FileText, Save } from 'lucide-react'
import { useToast } from '@/hooks/use-toast'
import { getSettings, updateSettings, uploadImage } from '@/lib/firebase/admin'

interface ProfileData {
  name: string
  title: string
  bio: string
  email: string
  phone: string
  location: string
  age?: number
  city?: string
  country?: string
  profileImage?: string
  resume?: string
  github?: string
  linkedin?: string
  twitter?: string
  website?: string
}

export function AboutManager() {
  const defaultProfile: ProfileData = {
    name: 'Devendra Dhurvey',
    title: 'Full-Stack Web Developer',
    bio: 'I began my technology journey through robotics and won the Best Robot Design Award at IIT Indore (Fluxus 2019). Currently studying full-stack development at Navgurukul, Dharamshala. I focus on building scalable, meaningful, and socially impactful technology.',
    email: 'dhauveydr502@gmail.com',
    phone: '+91 XXXXX XXXXX',
    location: 'Dharamshala, Himachal Pradesh, India',
    age: 18,
    city: 'Dharamshala',
    country: 'India',
    profileImage: 'https://res.cloudinary.com/dmmynp0dg/image/upload/v1771045711/IMG_20260201_114550660_m8noi1.jpg',
    resume: '',
    github: 'https://github.com/devendra-dhurvey',
    linkedin: 'https://linkedin.com/in/devendra-dhurvey',
    twitter: 'https://twitter.com/devendra',
    website: ''
  }

  const [profile, setProfile] = useState<ProfileData>(defaultProfile)
  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const [profileImageFile, setProfileImageFile] = useState<File | null>(null)
  const [profileImagePreview, setProfileImagePreview] = useState<string>('')
  const [resumeFile, setResumeFile] = useState<File | null>(null)
  const [uploadMethod, setUploadMethod] = useState<'upload' | 'url'>('upload')
  const [showingDemo, setShowingDemo] = useState(false)
  const { toast } = useToast()

  useEffect(() => {
    loadProfile()
  }, [])

  const loadProfile = async () => {
    try {
      const settings = await getSettings()
      if (settings && settings.profile) {
        setProfile(settings.profile)
        setProfileImagePreview(settings.profile.profileImage || '')
        setShowingDemo(false)
        toast({
          title: "✅ Firebase Data Loaded",
          description: "Profile loaded from database",
        })
      } else {
        // Use default data if Firebase is empty
        setProfile(defaultProfile)
        setProfileImagePreview(defaultProfile.profileImage || '')
        setShowingDemo(true)
        toast({
          title: "✅ Your Profile Loaded",
          description: "Edit and save when ready.",
        })
      }
    } catch (error) {
      console.error('Error loading profile:', error)
      // Use default data on error
      setProfile(defaultProfile)
      setProfileImagePreview(defaultProfile.profileImage || '')
      setShowingDemo(true)
      toast({
        title: "✅ Your Profile Loaded",
        description: "Edit and save when ready.",
      })
    } finally {
      setIsLoading(false)
    }
  }

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        toast({
          title: "❌ File too large",
          description: "Please select an image under 5MB",
          variant: "destructive"
        })
        return
      }
      setProfileImageFile(file)
      setProfileImagePreview(URL.createObjectURL(file))
    }
  }

  const handleResumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      if (file.size > 10 * 1024 * 1024) {
        toast({
          title: "❌ File too large",
          description: "Please select a resume under 10MB",
          variant: "destructive"
        })
        return
      }
      setResumeFile(file)
      toast({
        title: "✅ File selected",
        description: file.name,
      })
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSaving(true)

    try {
      let profileImageUrl = profile.profileImage
      let resumeUrl = profile.resume

      if (profileImageFile && uploadMethod === 'upload') {
        toast({
          title: "⏳ Uploading profile image...",
          description: "Please wait",
        })
        profileImageUrl = await uploadImage(profileImageFile, 'profile')
      }

      if (resumeFile) {
        toast({
          title: "⏳ Uploading resume...",
          description: "Please wait",
        })
        resumeUrl = await uploadImage(resumeFile, 'resumes')
      }

      const updatedProfile = {
        ...profile,
        profileImage: profileImageUrl,
        resume: resumeUrl
      }

      await updateSettings({ profile: updatedProfile })
      setProfile(updatedProfile)
      setProfileImageFile(null)
      setProfileImagePreview('')
      setResumeFile(null)

      toast({
        title: "✅ Profile Updated",
        description: "Your profile information has been saved successfully",
      })
    } catch (error) {
      console.error('Error saving profile:', error)
      toast({
        title: "❌ Error",
        description: "Failed to save profile. Please try again.",
        variant: "destructive"
      })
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
        <div>
          <CardTitle>Profile & About</CardTitle>
          <CardDescription>Manage your personal information and social links</CardDescription>
        </div>
      </CardHeader>

      <CardContent>
        {showingDemo && (
          <div className="mb-6 p-4 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg">
            <p className="text-sm text-blue-800 dark:text-blue-200">
              ✅ <strong>Your Original Profile Data</strong> - All information loaded from your portfolio. 
              Edit any field and click Save to update.
            </p>
          </div>
        )}
        
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Profile Image */}
          <div className="space-y-4">
            <Label className="text-base font-semibold flex items-center gap-2">
              <User className="w-5 h-5" />
              Profile Image
            </Label>
            
            <Tabs value={uploadMethod} onValueChange={(val) => setUploadMethod(val as 'upload' | 'url')} className="w-full">
              <TabsList className="grid w-full grid-cols-2 mb-4">
                <TabsTrigger value="upload">
                  <Upload className="w-4 h-4 mr-2" />
                  Upload File
                </TabsTrigger>
                <TabsTrigger value="url">
                  <LinkIcon className="w-4 h-4 mr-2" />
                  Image URL
                </TabsTrigger>
              </TabsList>

              <TabsContent value="upload" className="space-y-4">
                <div className="flex items-start gap-6">
                  <div className="flex-shrink-0">
                    <div className="w-32 h-32 rounded-full border-4 border-border overflow-hidden bg-muted flex items-center justify-center">
                      {(uploadMethod === 'upload' && profileImagePreview) || (uploadMethod === 'upload' && profile.profileImage) ? (
                        <img 
                          src={profileImagePreview || profile.profileImage} 
                          alt="Profile" 
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <User className="w-16 h-16 text-muted-foreground" />
                      )}
                    </div>
                  </div>
                  
                  <div className="flex-1 space-y-2">
                    <p className="text-sm text-muted-foreground">
                      Upload a professional profile photo. Recommended size: 400x400px
                    </p>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => document.getElementById('profile-image-upload')?.click()}
                    >
                      <Upload className="w-4 h-4 mr-2" />
                      {profile.profileImage ? 'Change Photo' : 'Upload Photo'}
                    </Button>
                    <Input
                      id="profile-image-upload"
                      type="file"
                      accept="image/*"
                      onChange={handleImageChange}
                      className="hidden"
                    />
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="url" className="space-y-4">
                <div className="flex items-start gap-6">
                  <div className="flex-shrink-0">
                    <div className="w-32 h-32 rounded-full border-4 border-border overflow-hidden bg-muted flex items-center justify-center">
                      {uploadMethod === 'url' && profile.profileImage ? (
                        <img 
                          src={profile.profileImage} 
                          alt="Profile" 
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            e.currentTarget.src = 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100"><text x="50%" y="50%" text-anchor="middle" dy=".3em" fill="%23999">Invalid</text></svg>'
                          }}
                        />
                      ) : (
                        <User className="w-16 h-16 text-muted-foreground" />
                      )}
                    </div>
                  </div>
                  
                  <div className="flex-1 space-y-2">
                    <Label>Image URL</Label>
                    <Input
                      type="url"
                      placeholder="https://example.com/profile.jpg"
                      value={profile.profileImage || ''}
                      onChange={(e) => {
                        setProfile({...profile, profileImage: e.target.value})
                        setProfileImagePreview(e.target.value)
                      }}
                    />
                    <p className="text-xs text-muted-foreground">
                      Enter a direct URL to your profile image (must be publicly accessible)
                    </p>
                  </div>
                </div>
              </TabsContent>
            </Tabs>
          </div>

          {/* Basic Info */}
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label className="flex items-center gap-2">
                <User className="w-4 h-4" />
                Full Name *
              </Label>
              <Input
                required
                value={profile.name}
                onChange={(e) => setProfile({...profile, name: e.target.value})}
                placeholder="Your full name"
              />
            </div>

            <div className="space-y-2">
              <Label className="flex items-center gap-2">
                <Briefcase className="w-4 h-4" />
                Professional Title *
              </Label>
              <Input
                required
                value={profile.title}
                onChange={(e) => setProfile({...profile, title: e.target.value})}
                placeholder="e.g., Full Stack Developer"
              />
            </div>

            <div className="space-y-2">
              <Label className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                Email *
              </Label>
              <Input
                required
                type="email"
                value={profile.email}
                onChange={(e) => setProfile({...profile, email: e.target.value})}
                placeholder="your.email@example.com"
              />
            </div>

            <div className="space-y-2">
              <Label className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                Phone
              </Label>
              <Input
                type="tel"
                value={profile.phone}
                onChange={(e) => setProfile({...profile, phone: e.target.value})}
                placeholder="+91 XXXXX XXXXX"
              />
            </div>

            <div className="space-y-2">
              <Label>Age</Label>
              <Input
                type="number"
                value={profile.age || ''}
                onChange={(e) => setProfile({...profile, age: parseInt(e.target.value) || undefined})}
                placeholder="18"
                min="1"
                max="120"
              />
            </div>

            <div className="space-y-2">
              <Label className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                City
              </Label>
              <Input
                value={profile.city || ''}
                onChange={(e) => setProfile({...profile, city: e.target.value})}
                placeholder="Dharamshala"
              />
            </div>

            <div className="space-y-2">
              <Label>Country</Label>
              <Input
                value={profile.country || ''}
                onChange={(e) => setProfile({...profile, country: e.target.value})}
                placeholder="India"
              />
            </div>

            <div className="space-y-2 md:col-span-2">
              <Label className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                Full Location
              </Label>
              <Input
                value={profile.location}
                onChange={(e) => setProfile({...profile, location: e.target.value})}
                placeholder="City, State, Country"
              />
            </div>
          </div>

          {/* Bio */}
          <div className="space-y-2">
            <Label className="text-base font-semibold">Bio / About Me *</Label>
            <Textarea
              required
              value={profile.bio}
              onChange={(e) => setProfile({...profile, bio: e.target.value})}
              placeholder="Write a brief introduction about yourself, your skills, and interests..."
              rows={5}
              className="resize-none"
            />
            <p className="text-xs text-muted-foreground">
              {profile.bio.length} characters
            </p>
          </div>

          {/* Resume Upload */}
          <div className="space-y-4">
            <Label className="text-base font-semibold flex items-center gap-2">
              <FileText className="w-5 h-5" />
              Resume / CV
            </Label>
            
            <div className="flex items-center gap-4">
              {profile.resume && (
                <Badge variant="secondary" className="text-sm">
                  Resume uploaded
                </Badge>
              )}
              <Button
                type="button"
                variant="outline"
                onClick={() => document.getElementById('resume-upload')?.click()}
              >
                <Upload className="w-4 h-4 mr-2" />
                {profile.resume ? 'Change Resume' : 'Upload Resume'}
              </Button>
              <Input
                id="resume-upload"
                type="file"
                accept=".pdf,.doc,.docx"
                onChange={handleResumeChange}
                className="hidden"
              />
            </div>
          </div>

          {/* Social Links */}
          <div className="space-y-4">
            <Label className="text-base font-semibold">Social Links</Label>
            
            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className="flex items-center gap-2">
                  <Github className="w-4 h-4" />
                  GitHub
                </Label>
                <Input
                  type="url"
                  value={profile.github}
                  onChange={(e) => setProfile({...profile, github: e.target.value})}
                  placeholder="https://github.com/username"
                />
              </div>

              <div className="space-y-2">
                <Label className="flex items-center gap-2">
                  <Linkedin className="w-4 h-4" />
                  LinkedIn
                </Label>
                <Input
                  type="url"
                  value={profile.linkedin}
                  onChange={(e) => setProfile({...profile, linkedin: e.target.value})}
                  placeholder="https://linkedin.com/in/username"
                />
              </div>

              <div className="space-y-2">
                <Label className="flex items-center gap-2">
                  <Twitter className="w-4 h-4" />
                  Twitter / X
                </Label>
                <Input
                  type="url"
                  value={profile.twitter}
                  onChange={(e) => setProfile({...profile, twitter: e.target.value})}
                  placeholder="https://twitter.com/username"
                />
              </div>

              <div className="space-y-2">
                <Label className="flex items-center gap-2">
                  <LinkIcon className="w-4 h-4" />
                  Website
                </Label>
                <Input
                  type="url"
                  value={profile.website}
                  onChange={(e) => setProfile({...profile, website: e.target.value})}
                  placeholder="https://yourwebsite.com"
                />
              </div>
            </div>
          </div>

          {/* Save Button */}
          <div className="flex justify-end pt-4">
            <Button 
              type="submit" 
              disabled={isSaving}
              className="min-w-[200px]"
            >
              {isSaving ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Saving...
                </>
              ) : (
                <>
                  <Save className="w-4 h-4 mr-2" />
                  Save Profile
                </>
              )}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
