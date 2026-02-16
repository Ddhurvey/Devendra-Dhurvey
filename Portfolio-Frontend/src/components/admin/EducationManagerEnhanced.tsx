'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from '@/components/ui/dialog'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { getEducation, addEducation, updateEducation, deleteEducation, uploadImage } from '@/lib/firebase/admin'
import { Plus, Edit2, Trash2, Upload, Loader2, Search, GraduationCap, MapPin, Calendar, FileText, Image as ImageIcon, X, Check, Link as LinkIcon } from 'lucide-react'
import { useToast } from '@/hooks/use-toast'
import { motion, AnimatePresence } from 'framer-motion'

interface Education {
  id?: string
  institution: string
  degree: string
  field: string
  startDate: string
  endDate: string
  location: string
  logo?: string
  description: string
}

const defaultEducation: Education[] = [
  {
    id: 'demo-1',
    institution: 'Navgurukul',
    degree: 'School of Programming',
    field: 'Web Development',
    startDate: '2025-01',
    endDate: 'Present',
    location: '',
    description: 'Learning Python, HTML, CSS, JavaScript, and life skills through hands-on coding projects.',
    logo: 'https://images.unsplash.com/photo-1516321497487-e288fb19713f?w=200'
  },
  {
    id: 'demo-2',
    institution: 'IGNOU',
    degree: 'Bachelor of Computer Applications (BCA)',
    field: 'Computer Science',
    startDate: '2025-06',
    endDate: 'Present',
    location: '',
    description: 'Distance learning BCA program covering programming fundamentals and software engineering.',
    logo: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=200'
  },
  {
    id: 'demo-3',
    institution: 'Saraswati Higher Secondary School',
    degree: '12th Senior Secondary',
    field: 'Science (PCM)',
    startDate: '2024-04',
    endDate: '2025-03',
    location: '',
    description: 'Completed senior secondary education with focus on Physics, Chemistry, and Mathematics.',
    logo: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=200'
  }
]

export function EducationManagerEnhanced() {
  const [education, setEducation] = useState<Education[]>([])
  const [displayEducation, setDisplayEducation] = useState<Education[]>(defaultEducation)
  const [filteredEducation, setFilteredEducation] = useState<Education[]>(defaultEducation)
  const [showingDemo, setShowingDemo] = useState(true)
  const [isLoading, setIsLoading] = useState(true)
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [logoFile, setLogoFile] = useState<File | null>(null)
  const [logoPreview, setLogoPreview] = useState<string>('')
  const [searchQuery, setSearchQuery] = useState('')
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null)
  const [uploadMethod, setUploadMethod] = useState<'upload' | 'url'>('upload')
  const { toast } = useToast()
  
  const [formData, setFormData] = useState<Education>({
    institution: '',
    degree: '',
    field: '',
    startDate: '',
    endDate: '',
    location: '',
    logo: '',
    description: ''
  })

  useEffect(() => {
    loadEducation()
  }, [])

  useEffect(() => {
    const filtered = displayEducation.filter(edu => 
      edu.institution.toLowerCase().includes(searchQuery.toLowerCase()) ||
      edu.degree.toLowerCase().includes(searchQuery.toLowerCase()) ||
      edu.field?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      edu.location?.toLowerCase().includes(searchQuery.toLowerCase())
    )
    setFilteredEducation(filtered)
  }, [searchQuery, displayEducation])

  const loadEducation = async () => {
    try {
      const data = await getEducation()
      if (data && data.length > 0) {
        setEducation(data as Education[])
        setDisplayEducation(data as Education[])
        setFilteredEducation(data as Education[])
        setShowingDemo(false)
        toast({
          title: "✅ Firebase Data Loaded",
          description: `${data.length} education entries from database`,
        })
      } else {
        // Use default data if Firebase is empty
        setDisplayEducation(defaultEducation)
        setFilteredEducation(defaultEducation)
        setShowingDemo(true)
        toast({
          title: "✅ Education Loaded",
          description: `Showing ${defaultEducation.length} education entries from your profile`,  
        })
      }
    } catch (error) {
      // Use default data on error
      setDisplayEducation(defaultEducation)
      setFilteredEducation(defaultEducation)
      setShowingDemo(true)
      toast({
        title: "✅ Education Loaded",
        description: `Showing ${defaultEducation.length} education entries from your profile`,
      })
    } finally {
      setIsLoading(false)
    }
  }

  const handleLogoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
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
      setLogoFile(file)
      setLogoPreview(URL.createObjectURL(file))
    }
  }

  const clearLogo = () => {
    setLogoFile(null)
    setLogoPreview('')
    setFormData({...formData, logo: ''})
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      let logoUrl = formData.logo

      // Only upload if file is selected and upload method is 'upload'
      if (logoFile && uploadMethod === 'upload') {
        toast({
          title: "⏳ Uploading logo...",
          description: "Please wait",
        })
        logoUrl = await uploadImage(logoFile, 'education-logos')
      }

      const dataToSave = { ...formData, logo: logoUrl }

      if (editingId) {
        await updateEducation(editingId, dataToSave)
        toast({
          title: "✅ Updated",
          description: `${formData.institution} updated successfully`,
        })
      } else {
        await addEducation(dataToSave)
        toast({
          title: "✅ Added",
          description: `${formData.institution} added successfully`,
        })
      }

      await loadEducation()
      setIsDialogOpen(false)
      resetForm()
    } catch (error) {
      toast({
        title: "❌ Error",
        description: "Failed to save education entry",
        variant: "destructive"
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleEdit = (edu: Education) => {
    setFormData(edu)
    // Create new entry for demo items instead of updating
    if (edu.id && edu.id.startsWith('demo-')) {
      setEditingId(null)
    } else {
      setEditingId(edu.id || null)
    }
    setLogoPreview(edu.logo || '')
    // Auto-select URL tab if logo is a URL
    if (edu.logo && (edu.logo.startsWith('http') || edu.logo.startsWith('https'))) {
      setUploadMethod('url')
    } else {
      setUploadMethod('upload')
    }
    setIsDialogOpen(true)
  }

  const handleDelete = async (id: string) => {
    try {
      await deleteEducation(id)
      await loadEducation()
      toast({
        title: "✅ Deleted",
        description: "Education entry deleted successfully",
      })
      setDeleteConfirmId(null)
    } catch (error) {
      toast({
        title: "❌ Error",
        description: "Failed to delete education entry",
        variant: "destructive"
      })
    }
  }

  const resetForm = () => {
    setFormData({
      institution: '',
      degree: '',
      field: '',
      startDate: '',
      endDate: '',
      location: '',
      logo: '',
      description: ''
    })
    setEditingId(null)
    setLogoFile(null)
    setLogoPreview('')
  }

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center py-12 space-y-4">
        <Loader2 className="w-12 h-12 animate-spin text-primary" />
        <p className="text-muted-foreground">Loading education data...</p>
      </div>
    )
  }

  return (
    <Card className="shadow-lg">
      <CardHeader className="space-y-4 pb-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <CardTitle className="text-2xl flex items-center gap-2">
              <GraduationCap className="w-6 h-6 text-primary" />
              Education Management
            </CardTitle>
            <CardDescription className="mt-2">
              Manage your educational background • {education.length} entries
            </CardDescription>
          </div>
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button onClick={resetForm} size="lg" className="shadow-md">
                <Plus className="w-5 h-5 mr-2" />
                Add Education
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle className="text-2xl flex items-center gap-2">
                  {editingId ? (
                    <>
                      <Edit2 className="w-6 h-6" />
                      Edit Education
                    </>
                  ) : (
                    <>
                      <Plus className="w-6 h-6" />
                      Add New Education
                    </>
                  )}
                </DialogTitle>
                <DialogDescription>
                  Fill in the educational details below. Fields marked with * are required.
                </DialogDescription>
              </DialogHeader>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Logo Upload Section */}
                <Card className="border-2 border-dashed">
                  <CardContent className="pt-6">
                    <Label className="text-base font-semibold flex items-center gap-2 mb-4">
                      <ImageIcon className="w-5 h-5" />
                      Institution Logo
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
                        {logoPreview && uploadMethod === 'upload' ? (
                          <div className="flex items-center gap-4">
                            <div className="relative">
                              <img 
                                src={logoPreview} 
                                alt="Logo preview" 
                                className="w-32 h-32 object-contain rounded-lg border-2 p-2 bg-white" 
                              />
                              <Button
                                type="button"
                                variant="destructive"
                                size="icon"
                                className="absolute -top-2 -right-2 rounded-full shadow-lg"
                                onClick={clearLogo}
                              >
                                <X className="w-4 h-4" />
                              </Button>
                            </div>
                            <div className="flex-1 space-y-2">
                              <p className="text-sm text-muted-foreground">Logo selected</p>
                              <Button
                                type="button"
                                variant="outline"
                                onClick={() => document.getElementById('logo-upload')?.click()}
                              >
                                <Upload className="w-4 h-4 mr-2" />
                                Change Logo
                              </Button>
                            </div>
                          </div>
                        ) : (
                          <div 
                            className="border-2 border-dashed rounded-lg p-8 text-center hover:border-primary transition-colors cursor-pointer"
                            onClick={() => document.getElementById('logo-upload')?.click()}
                          >
                            <ImageIcon className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
                            <p className="text-sm text-muted-foreground mb-2">
                              Click to upload institution logo
                            </p>
                            <p className="text-xs text-muted-foreground">
                              PNG, JPG up to 5MB
                            </p>
                          </div>
                        )}
                        
                        <Input
                          id="logo-upload"
                          type="file"
                          accept="image/*"
                          onChange={handleLogoChange}
                          className="hidden"
                        />
                      </TabsContent>

                      <TabsContent value="url" className="space-y-4">
                        <div className="space-y-2">
                          <Label>Image URL</Label>
                          <Input
                            type="url"
                            placeholder="https://example.com/logo.png"
                            value={formData.logo || ''}
                            onChange={(e) => {
                              setFormData({...formData, logo: e.target.value})
                              setLogoPreview(e.target.value)
                            }}
                            className="h-11"
                          />
                          <p className="text-xs text-muted-foreground">
                            Enter a direct URL to an image (must be publicly accessible)
                          </p>
                        </div>

                        {formData.logo && (
                          <div className="relative w-32 h-32 mx-auto">
                            <img 
                              src={formData.logo} 
                              alt="Logo preview" 
                              className="w-full h-full object-contain rounded-lg border-2 p-2 bg-white" 
                              onError={(e) => {
                                e.currentTarget.src = 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100"><text x="50%" y="50%" text-anchor="middle" dy=".3em" fill="%23999">Invalid URL</text></svg>'
                              }}
                            />
                            <Button
                              type="button"
                              variant="destructive"
                              size="icon"
                              className="absolute -top-2 -right-2 rounded-full shadow-lg"
                              onClick={clearLogo}
                            >
                              <X className="w-4 h-4" />
                            </Button>
                          </div>
                        )}
                      </TabsContent>
                    </Tabs>
                  </CardContent>
                </Card>

                {/* Basic Information */}
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label className="text-base font-semibold flex items-center gap-2">
                      <GraduationCap className="w-4 h-4" />
                      Institution Name *
                    </Label>
                    <Input
                      required
                      value={formData.institution}
                      onChange={(e) => setFormData({...formData, institution: e.target.value})}
                      placeholder="e.g., Navgurukul"
                      className="h-11"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label className="text-base font-semibold flex items-center gap-2">
                      <FileText className="w-4 h-4" />
                      Degree/Certificate *
                    </Label>
                    <Input
                      required
                      value={formData.degree}
                      onChange={(e) => setFormData({...formData, degree: e.target.value})}
                      placeholder="e.g., Full Stack Development"
                      className="h-11"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label className="text-base">Field of Study</Label>
                    <Input
                      value={formData.field}
                      onChange={(e) => setFormData({...formData, field: e.target.value})}
                      placeholder="e.g., Computer Science"
                      className="h-11"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label className="text-base flex items-center gap-2">
                      <MapPin className="w-4 h-4" />
                      Location
                    </Label>
                    <Input
                      value={formData.location}
                      onChange={(e) => setFormData({...formData, location: e.target.value})}
                      placeholder="e.g., Dharamshala, HP"
                      className="h-11"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label className="text-base flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      Start Date *
                    </Label>
                    <Input
                      required
                      type="month"
                      value={formData.startDate}
                      onChange={(e) => setFormData({...formData, startDate: e.target.value})}
                      className="h-11"
                    />
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <Label className="text-base flex items-center gap-2">
                        <Calendar className="w-4 h-4" />
                        End Date
                      </Label>
                      <div className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          id="currently-studying"
                          className="w-4 h-4 rounded border-gray-300 text-primary focus:ring-primary"
                          checked={formData.endDate === 'Present'}
                          onChange={(e) => {
                            setFormData({
                              ...formData,
                              endDate: e.target.checked ? 'Present' : ''
                            })
                          }}
                        />
                        <label
                          htmlFor="currently-studying"
                          className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                        >
                          Present
                        </label>
                      </div>
                    </div>
                    <Input
                      type="month"
                      value={formData.endDate === 'Present' ? '' : formData.endDate}
                      onChange={(e) => setFormData({...formData, endDate: e.target.value})}
                      placeholder="Select date"
                      disabled={formData.endDate === 'Present'}
                      className="h-11"
                    />
                  </div>
                </div>

                {/* Description */}
                <div className="space-y-2">
                  <Label className="text-base font-semibold">Description</Label>
                  <Textarea
                    value={formData.description}
                    onChange={(e) => setFormData({...formData, description: e.target.value})}
                    placeholder="Brief description of what you learned, achievements, or key highlights..."
                    rows={4}
                    className="resize-none"
                  />
                  <p className="text-xs text-muted-foreground">
                    {formData.description.length} characters
                  </p>
                </div>

                {/* Action Buttons */}
                <DialogFooter className="gap-2">
                  <Button 
                    type="button" 
                    variant="outline" 
                    onClick={() => setIsDialogOpen(false)}
                    disabled={isSubmitting}
                  >
                    Cancel
                  </Button>
                  <Button 
                    type="submit" 
                    disabled={isSubmitting}
                    className="min-w-[120px]"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        Saving...
                      </>
                    ) : (
                      <>
                        <Check className="w-4 h-4 mr-2" />
                        {editingId ? 'Update' : 'Add'} Education
                      </>
                    )}
                  </Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
          <Input
            placeholder="Search by institution, degree, field, or location..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 h-11"
          />
        </div>
      </CardHeader>

      <CardContent>
        {/* Demo Data Banner */}
        {showingDemo && (
          <div className="mb-6 p-4 bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800 rounded-lg">
            <div className="flex items-start gap-3">
              <div className="text-2xl">ℹ️</div>
              <div>
                <h4 className="font-semibold text-blue-900 dark:text-blue-100 mb-1">
                  Showing Demo Data
                </h4>
                <p className="text-sm text-blue-700 dark:text-blue-300">
                  These are sample education entries. Add your own education by clicking the "Add Education" button above.
                </p>
              </div>
            </div>
          </div>
        )}
        
        {filteredEducation.length === 0 ? (
          <div className="text-center py-12">
            {searchQuery ? (
              <>
                <Search className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
                <p className="text-lg font-medium">No results found</p>
                <p className="text-muted-foreground mt-2">
                  Try adjusting your search query
                </p>
              </>
            ) : (
              <>
                <GraduationCap className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
                <p className="text-lg font-medium">No education entries yet</p>
                <p className="text-muted-foreground mt-2">
                  Click "Add Education" to get started
                </p>
              </>
            )}
          </div>
        ) : (
          <div className="grid gap-6">
            <AnimatePresence mode="popLayout">
              {filteredEducation.map((edu, index) => (
                <motion.div
                  key={edu.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.2, delay: index * 0.05 }}
                >
                  <Card className="hover:shadow-lg transition-all duration-300 border-2 hover:border-primary/50">
                    <CardContent className="p-6">
                      <div className="flex flex-col sm:flex-row items-start gap-6">
                        {/* Logo */}
                        <div className="flex-shrink-0">
                          {edu.logo ? (
                            <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-lg border-2 p-2 bg-white flex items-center justify-center">
                              <img 
                                src={edu.logo} 
                                alt={edu.institution} 
                                className="w-full h-full object-contain"
                              />
                            </div>
                          ) : (
                            <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-lg border-2 bg-muted flex items-center justify-center">
                              <GraduationCap className="w-10 h-10 text-muted-foreground" />
                            </div>
                          )}
                        </div>

                        {/* Content */}
                        <div className="flex-1 space-y-3">
                          <div>
                            <h3 className="text-xl font-bold text-primary">{edu.degree}</h3>
                            <p className="text-lg font-semibold mt-1">{edu.institution}</p>
                          </div>

                          <div className="flex flex-wrap gap-3">
                            {edu.field && (
                              <Badge variant="secondary" className="text-sm">
                                <FileText className="w-3 h-3 mr-1" />
                                {edu.field}
                              </Badge>
                            )}
                            {edu.location && (
                              <Badge variant="outline" className="text-sm">
                                <MapPin className="w-3 h-3 mr-1" />
                                {edu.location}
                              </Badge>
                            )}
                            <Badge variant="outline" className="text-sm">
                              <Calendar className="w-3 h-3 mr-1" />
                              {edu.startDate} - {edu.endDate || 'Present'}
                            </Badge>
                          </div>

                          {edu.description && (
                            <p className="text-muted-foreground leading-relaxed">
                              {edu.description}
                            </p>
                          )}
                        </div>

                        {/* Actions */}
                        <div className="flex sm:flex-col gap-2 self-start">
                          <Button 
                            size="icon" 
                            variant="outline" 
                            onClick={() => handleEdit(edu)}
                            className="hover:bg-primary hover:text-primary-foreground transition-colors"
                          >
                            <Edit2 className="w-4 h-4" />
                          </Button>
                          
                          <Dialog open={deleteConfirmId === edu.id} onOpenChange={(open) => !open && setDeleteConfirmId(null)}>
                            <DialogTrigger asChild>
                              <Button 
                                size="icon" 
                                variant="outline"
                                className="hover:bg-destructive hover:text-destructive-foreground transition-colors"
                                onClick={() => setDeleteConfirmId(edu.id || null)}
                              >
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            </DialogTrigger>
                            <DialogContent>
                              <DialogHeader>
                                <DialogTitle>Confirm Deletion</DialogTitle>
                                <DialogDescription>
                                  Are you sure you want to delete <strong>{edu.institution}</strong>? This action cannot be undone.
                                </DialogDescription>
                              </DialogHeader>
                              <DialogFooter>
                                <Button variant="outline" onClick={() => setDeleteConfirmId(null)}>
                                  Cancel
                                </Button>
                                <Button 
                                  variant="destructive" 
                                  onClick={() => handleDelete(edu.id!)}
                                >
                                  <Trash2 className="w-4 h-4 mr-2" />
                                  Delete
                                </Button>
                              </DialogFooter>
                            </DialogContent>
                          </Dialog>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
