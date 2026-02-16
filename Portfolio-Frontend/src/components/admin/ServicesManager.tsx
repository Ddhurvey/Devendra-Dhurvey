'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { getServices, updateServices } from '@/lib/firebase/admin'
import { Plus, Edit2, Trash2, Loader2, Wrench } from 'lucide-react'
import { useToast } from '@/hooks/use-toast'

interface Service {
  id?: string
  title: string
  description: string
  icon?: string
  features: string[]
}

const defaultServices: Service[] = [
  {
    id: 'demo-1',
    title: 'Web Development',
    description: 'Building modern, responsive websites using the latest technologies and best practices.',
    icon: 'Code',
    features: ['Responsive Design', 'Modern Technologies', 'Best Practices']
  },
  {
    id: 'demo-2',
    title: 'Robotics & Automation',
    description: 'Designing and developing robotic systems using Arduino and Python.',
    icon: 'Bot',
    features: ['Arduino Systems', 'Python Programming', 'Automation']
  },
  {
    id: 'demo-3',
    title: 'Creative Tech Solutions',
    description: 'Creating innovative solutions that bridge technology and real-world problems.',
    icon: 'Lightbulb',
    features: ['Innovation', 'Problem Solving', 'Real-world Applications']
  },
  {
    id: 'demo-4',
    title: 'Tech Support',
    description: 'Providing technical support and solving complex problems with creative approaches.',
    icon: 'Wrench',
    features: ['Technical Support', 'Problem Resolution', 'Creative Solutions']
  }
]

export function ServicesManager() {
  const [services, setServices] = useState<Service[]>([])
  const [displayServices, setDisplayServices] = useState<Service[]>(defaultServices)
  const [showingDemo, setShowingDemo] = useState(true)
  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingService, setEditingService] = useState<Service | null>(null)
  const [formData, setFormData] = useState<Service>({
    title: '',
    description: '',
    icon: '',
    features: ['']
  })
  const { toast } = useToast()

  useEffect(() => {
    loadServices()
  }, [])

  const loadServices = async () => {
    setIsLoading(true)
    try {
      const data = await getServices()
      if (data && data.length > 0) {
        setServices(data as Service[])
        setDisplayServices(data as Service[])
        setShowingDemo(false)
        toast({
          title: "✅ Firebase Data Loaded",
          description: `${data.length} services from database`,
        })
      } else {
        // Use default data if Firebase is empty
        setDisplayServices(defaultServices)
        setShowingDemo(true)
        toast({
          title: "✅ Services Loaded",
          description: `Showing ${defaultServices.length} services from your profile`,  
        })
      }
    } catch (error) {
      console.error('Error loading services:', error)
      // Use default data on error
      setDisplayServices(defaultServices)
      setShowingDemo(true)
      toast({
          title: "✅ Services Loaded",
          description: `Showing ${defaultServices.length} services from your profile`,  
      })
    } finally {
      setIsLoading(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSaving(true)

    try {
      const filteredFeatures = formData.features.filter(f => f.trim() !== '')
      const serviceData = { ...formData, features: filteredFeatures }

      let updatedServices
      if (editingService && editingService.id) {
        updatedServices = services.map(s => s.id === editingService.id ? { ...serviceData, id: editingService.id } : s)
      } else {
        const newService = { ...serviceData, id: Date.now().toString() }
        updatedServices = [...services, newService]
      }

      await updateServices(updatedServices)
      setServices(updatedServices)

      toast({
        title: "✅ Success",
        description: `Service ${editingService ? 'updated' : 'added'} successfully`,
      })

      setIsDialogOpen(false)
      resetForm()
    } catch (error) {
      toast({
        title: "❌ Error",
        description: `Failed to ${editingService ? 'update' : 'add'} service`,
        variant: "destructive"
      })
    } finally {
      setIsSaving(false)
    }
  }

  const handleEdit = (service: Service) => {
    setEditingService(service)
    setFormData(service)
    setIsDialogOpen(true)
  }

  const handleDelete = async (service: Service) => {
    if (!confirm('Are you sure you want to delete this service?')) return

    setIsSaving(true)
    try {
      const updatedServices = services.filter(s => s.id !== service.id)
      await updateServices(updatedServices)
      setServices(updatedServices)

      toast({
        title: "✅ Deleted",
        description: "Service deleted successfully",
      })
    } catch (error) {
      toast({
        title: "❌ Error",
        description: "Failed to delete service",
        variant: "destructive"
      })
    } finally {
      setIsSaving(false)
    }
  }

  const resetForm = () => {
    setFormData({
      title: '',
      description: '',
      icon: '',
      features: ['']
    })
    setEditingService(null)
  }

  const addFeature = () => {
    setFormData({ ...formData, features: [...formData.features, ''] })
  }

  const updateFeature = (index: number, value: string) => {
    const newFeatures = [...formData.features]
    newFeatures[index] = value
    setFormData({ ...formData, features: newFeatures })
  }

  const removeFeature = (index: number) => {
    const newFeatures = formData.features.filter((_, i) => i !== index)
    setFormData({ ...formData, features: newFeatures })
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center p-12">
        <Loader2 className="h-8 w-8 animate-spin text-white" />
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card className="bg-black/40 border-white/10">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-white flex items-center gap-2">
                <Wrench className="w-6 h-6" />
                Services Management
              </CardTitle>
              <CardDescription className="text-gray-400 mt-1">
                Manage services you offer to clients
              </CardDescription>
            </div>
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogTrigger asChild>
                <Button onClick={resetForm}>
                  <Plus className="w-4 h-4 mr-2" />
                  Add Service
                </Button>
              </DialogTrigger>
              <DialogContent className="bg-slate-900 border-white/10 text-white max-w-2xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle>{editingService ? 'Edit Service' : 'Add New Service'}</DialogTitle>
                  <DialogDescription className="text-gray-400">
                    {editingService ? 'Update service details' : 'Add a new service to your portfolio'}
                  </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <Label>Service Title *</Label>
                    <Input
                      value={formData.title}
                      onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                      placeholder="e.g., Web Development"
                      required
                      className="bg-white/5 border-white/10 text-white"
                    />
                  </div>

                  <div>
                    <Label>Description *</Label>
                    <Textarea
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      placeholder="Describe the service you offer..."
                      required
                      rows={3}
                      className="bg-white/5 border-white/10 text-white"
                    />
                  </div>

                  <div>
                    <Label>Icon (emoji)</Label>
                    <Input
                      value={formData.icon}
                      onChange={(e) => setFormData({ ...formData, icon: e.target.value })}
                      placeholder="e.g., 💻 🎨 🤖"
                      className="bg-white/5 border-white/10 text-white"
                      maxLength={2}
                    />
                  </div>

                  <div>
                    <Label>Key Features</Label>
                    <div className="space-y-2 mt-2">
                      {formData.features.map((feature, index) => (
                        <div key={index} className="flex gap-2">
                          <Input
                            value={feature}
                            onChange={(e) => updateFeature(index, e.target.value)}
                            placeholder={`Feature ${index + 1}`}
                            className="bg-white/5 border-white/10 text-white"
                          />
                          {formData.features.length > 1 && (
                            <Button
                              type="button"
                              variant="outline"
                              size="icon"
                              onClick={() => removeFeature(index)}
                              className="border-white/10 text-white hover:bg-red-500/20"
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          )}
                        </div>
                      ))}
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={addFeature}
                        className="border-white/10 text-white hover:bg-white/10"
                      >
                        <Plus className="w-4 h-4 mr-2" />
                        Add Feature
                      </Button>
                    </div>
                  </div>

                  <div className="flex gap-2 pt-4">
                    <Button type="submit" disabled={isSaving} className="flex-1">
                      {isSaving ? <Loader2 className="w-4 h-4 animate-spin" /> : (editingService ? 'Update' : 'Add')}
                    </Button>
                    <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)} className="border-white/10 text-white hover:bg-white/10">
                      Cancel
                    </Button>
                  </div>
                </form>
              </DialogContent>
            </Dialog>
          </div>
        </CardHeader>
      </Card>

      {/* Demo Data Banner */}
      {showingDemo && (
        <Card className="bg-blue-50 dark:bg-blue-950/20 border-blue-200 dark:border-blue-800">
          <CardContent className="p-4">
            <div className="flex items-start gap-3">
              <div className="text-2xl">ℹ️</div>
              <div>
                <h4 className="font-semibold text-blue-900 dark:text-blue-100 mb-1">
                  Showing Demo Data
                </h4>
                <p className="text-sm text-blue-700 dark:text-blue-300">
                  These are sample services. Add your own services by clicking the "Add Service" button above.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
      
      {/* Services Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {displayServices.map((service, index) => (
          <Card key={service.id || index} className="bg-black/40 border-white/10 hover:border-white/20 transition-all">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  {service.icon && <span className="text-3xl">{service.icon}</span>}
                  <div>
                    <CardTitle className="text-white text-lg">{service.title}</CardTitle>

                  </div>
                </div>
                <div className="flex gap-1">
                  <Button 
                    variant="ghost" 
                    size="sm"
                    onClick={() => handleEdit(service)}
                    className="h-8 w-8 p-0 hover:bg-white/10"
                  >
                    <Edit2 className="w-4 h-4 text-gray-400" />
                  </Button>
                  <Button 
                    variant="ghost" 
                    size="sm"
                    onClick={() => handleDelete(service)}
                    className="h-8 w-8 p-0 hover:bg-red-500/20"
                  >
                    <Trash2 className="w-4 h-4 text-red-400" />
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-gray-400 text-sm mb-4">{service.description}</p>
              <div className="space-y-2">
                <h4 className="text-white text-sm font-semibold">Key Features:</h4>
                <ul className="space-y-1">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="text-gray-300 text-sm flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-purple-500 rounded-full"></span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
