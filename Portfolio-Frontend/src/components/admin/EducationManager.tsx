'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { getEducation, addEducation, updateEducation, deleteEducation, uploadImage } from '@/lib/firebase/admin'
import { Plus, Edit2, Trash2, Upload, Loader2 } from 'lucide-react'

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

export function EducationManager() {
  const [education, setEducation] = useState<Education[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [logoFile, setLogoFile] = useState<File | null>(null)
  const [logoPreview, setLogoPreview] = useState<string>('')
  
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

  const loadEducation = async () => {
    try {
      const data = await getEducation()
      setEducation(data as Education[])
    } catch (error) {
      alert('Failed to load education data')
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      let logoUrl = formData.logo

      // Upload logo if new file selected
      if (logoFile) {
        logoUrl = await uploadImage(logoFile, 'education-logos')
      }

      const dataToSave = { ...formData, logo: logoUrl }

      if (editingId) {
        await updateEducation(editingId, dataToSave)
        alert('Education updated successfully!')
      } else {
        await addEducation(dataToSave)
        alert('Education added successfully!')
      }

      await loadEducation()
      setIsDialogOpen(false)
      resetForm()
    } catch (error) {
      alert('Failed to save education')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleEdit = (edu: Education) => {
    setFormData(edu)
    setEditingId(edu.id || null)
    setLogoPreview(edu.logo || '')
    setIsDialogOpen(true)
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this education entry?')) return

    try {
      await deleteEducation(id)
      await loadEducation()
      alert('Education deleted successfully!')
    } catch (error) {
      alert('Failed to delete education')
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
      <div className="flex items-center justify-center py-12">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    )
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Education Management</CardTitle>
            <CardDescription>Manage your educational background with school/college logos</CardDescription>
          </div>
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button onClick={resetForm}>
                <Plus className="w-4 h-4 mr-2" />
                Add Education
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>{editingId ? 'Edit' : 'Add'} Education</DialogTitle>
                <DialogDescription>Fill in the education details below</DialogDescription>
              </DialogHeader>
              
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Institution Name *</Label>
                    <Input
                      required
                      value={formData.institution}
                      onChange={(e) => setFormData({...formData, institution: e.target.value})}
                      placeholder="e.g., Navgurukul"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>Degree/Certificate *</Label>
                    <Input
                      required
                      value={formData.degree}
                      onChange={(e) => setFormData({...formData, degree: e.target.value})}
                      placeholder="e.g., Full Stack Development"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>Field of Study</Label>
                    <Input
                      value={formData.field}
                      onChange={(e) => setFormData({...formData, field: e.target.value})}
                      placeholder="e.g., Computer Science"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>Location</Label>
                    <Input
                      value={formData.location}
                      onChange={(e) => setFormData({...formData, location: e.target.value})}
                      placeholder="e.g., Dharamshala, HP"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>Start Date *</Label>
                    <Input
                      required
                      type="month"
                      value={formData.startDate}
                      onChange={(e) => setFormData({...formData, startDate: e.target.value})}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>End Date</Label>
                    <Input
                      type="month"
                      value={formData.endDate}
                      onChange={(e) => setFormData({...formData, endDate: e.target.value})}
                      placeholder="Leave empty if ongoing"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Institution Logo</Label>
                  <div className="flex items-center gap-4">
                    <Input
                      type="file"
                      accept="image/*"
                      onChange={handleLogoChange}
                      className="flex-1"
                    />
                    {logoPreview && (
                      <img src={logoPreview} alt="Logo preview" className="w-16 h-16 object-contain rounded border" />
                    )}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Description</Label>
                  <Textarea
                    value={formData.description}
                    onChange={(e) => setFormData({...formData, description: e.target.value})}
                    placeholder="Brief description of what you learned or achieved"
                    rows={3}
                  />
                </div>

                <div className="flex gap-2 pt-4">
                  <Button type="submit" disabled={isSubmitting} className="flex-1">
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        Saving...
                      </>
                    ) : (
                      'Save Education'
                    )}
                  </Button>
                  <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>
                    Cancel
                  </Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>
        </div>
      </CardHeader>

      <CardContent>
        {education.length === 0 ? (
          <p className="text-center text-muted-foreground py-8">
            No education entries yet. Click "Add Education" to get started.
          </p>
        ) : (
          <div className="space-y-4">
            {education.map((edu) => (
              <div key={edu.id} className="border rounded-lg p-4 hover:bg-accent/50 transition-colors">
                <div className="flex items-start gap-4">
                  {edu.logo && (
                    <img src={edu.logo} alt={edu.institution} className="w-16 h-16 object-contain rounded border" />
                  )}
                  <div className="flex-1">
                    <h3 className="font-semibold text-lg">{edu.degree}</h3>
                    <p className="text-primary font-medium">{edu.institution}</p>
                    {edu.field && <p className="text-sm text-muted-foreground">{edu.field}</p>}
                    <p className="text-sm text-muted-foreground">{edu.location}</p>
                    <p className="text-sm text-muted-foreground mt-1">
                      {edu.startDate} - {edu.endDate || 'Present'}
                    </p>
                    {edu.description && (
                      <p className="text-sm mt-2">{edu.description}</p>
                    )}
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline" onClick={() => handleEdit(edu)}>
                      <Edit2 className="w-4 h-4" />
                    </Button>
                    <Button size="sm" variant="destructive" onClick={() => handleDelete(edu.id!)}>
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
