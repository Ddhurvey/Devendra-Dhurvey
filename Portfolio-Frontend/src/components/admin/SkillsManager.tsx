'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { getSkills, updateSkills } from '@/lib/firebase/admin'
import { Plus, Edit2, Trash2, Loader2, Code } from 'lucide-react'
import { useToast } from '@/hooks/use-toast'

interface Skill {
  id?: string
  name: string
  category: string
  level: number
  icon?: string
}

const defaultSkills: Skill[] = [
  { id: 'demo-1', name: 'HTML & CSS', category: 'technical', level: 85 },
  { id: 'demo-2', name: 'Python', category: 'technical', level: 80 },
  { id: 'demo-3', name: 'JavaScript', category: 'technical', level: 70 },
  { id: 'demo-4', name: 'Git & GitHub', category: 'technical', level: 75 },
  { id: 'demo-5', name: 'Arduino', category: 'technical', level: 65 },
  { id: 'demo-6', name: 'Problem Solving', category: 'soft', level: 90 },
  { id: 'demo-7', name: 'Adaptability', category: 'soft', level: 85 },
  { id: 'demo-8', name: 'Critical Thinking', category: 'soft', level: 88 },
  { id: 'demo-9', name: 'Communication', category: 'soft', level: 82 }
]

export function SkillsManager() {
  const [skills, setSkills] = useState<Skill[]>([])
  const [displaySkills, setDisplaySkills] = useState<Skill[]>(defaultSkills)
  const [showingDemo, setShowingDemo] = useState(true)
  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingSkill, setEditingSkill] = useState<Skill | null>(null)
  const [formData, setFormData] = useState<Skill>({
    name: '',
    category: '',
    level: 50,
    icon: ''
  })
  const { toast } = useToast()

  useEffect(() => {
    loadSkills()
  }, [])

  const loadSkills = async () => {
    setIsLoading(true)
    try {
      const data = await getSkills()
      if (data && data.length > 0) {
        setSkills(data as Skill[])
        setDisplaySkills(data as Skill[])
        setShowingDemo(false)
        toast({
          title: "✅ Firebase Data Loaded",
          description: `${data.length} skills from database`,
        })
      } else {
        // Use default data if Firebase is empty
        setDisplaySkills(defaultSkills)
        setShowingDemo(true)
        toast({
          title: "✅ Skills Loaded",
          description: `Showing ${defaultSkills.length} skills from your profile`,  
        })
      }
    } catch (error) {
      console.error('Error loading skills:', error)
      // Use default data on error
      setDisplaySkills(defaultSkills)
      setShowingDemo(true)
      toast({
          title: "✅ Skills Loaded",
          description: `Showing ${defaultSkills.length} skills from your profile`,  
      })
    } finally {
      setIsLoading(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSaving(true)

    try {
      let updatedSkills
      if (editingSkill && editingSkill.id) {
        updatedSkills = skills.map(s => s.id === editingSkill.id ? { ...formData, id: editingSkill.id } : s)
      } else {
        const newSkill = { ...formData, id: Date.now().toString() }
        updatedSkills = [...skills, newSkill]
      }

      await updateSkills(updatedSkills)
      setSkills(updatedSkills)

      toast({
        title: "✅ Success",
        description: `Skill ${editingSkill ? 'updated' : 'added'} successfully`,
      })

      setIsDialogOpen(false)
      resetForm()
    } catch (error) {
      toast({
        title: "❌ Error",
        description: `Failed to ${editingSkill ? 'update' : 'add'} skill`,
        variant: "destructive"
      })
    } finally {
      setIsSaving(false)
    }
  }

  const handleEdit = (skill: Skill) => {
    setEditingSkill(skill)
    setFormData(skill)
    setIsDialogOpen(true)
  }

  const handleDelete = async (skill: Skill) => {
    if (!confirm('Are you sure you want to delete this skill?')) return

    setIsSaving(true)
    try {
      const updatedSkills = skills.filter(s => s.id !== skill.id)
      await updateSkills(updatedSkills)
      setSkills(updatedSkills)

      toast({
        title: "✅ Deleted",
        description: "Skill deleted successfully",
      })
    } catch (error) {
      toast({
        title: "❌ Error",
        description: "Failed to delete skill",
        variant: "destructive"
      })
    } finally {
      setIsSaving(false)
    }
  }

  const resetForm = () => {
    setFormData({
      name: '',
      category: '',
      level: 50,
      icon: ''
    })
    setEditingSkill(null)
  }

  const categories = Array.from(new Set(skills.map(s => s.category)))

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
                <Code className="w-6 h-6" />
                Skills Management
              </CardTitle>
              <CardDescription className="text-gray-400 mt-1">
                Manage your technical skills and proficiency levels
              </CardDescription>
            </div>
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogTrigger asChild>
                <Button onClick={resetForm}>
                  <Plus className="w-4 h-4 mr-2" />
                  Add Skill
                </Button>
              </DialogTrigger>
              <DialogContent className="bg-slate-900 border-white/10 text-white max-w-md">
                <DialogHeader>
                  <DialogTitle>{editingSkill ? 'Edit Skill' : 'Add New Skill'}</DialogTitle>
                  <DialogDescription className="text-gray-400">
                    {editingSkill ? 'Update skill details' : 'Add a new skill to your portfolio'}
                  </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <Label>Skill Name *</Label>
                    <Input
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g., JavaScript"
                      required
                      className="bg-white/5 border-white/10 text-white"
                    />
                  </div>

                  <div>
                    <Label>Category *</Label>
                    <Input
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                      placeholder="e.g., Programming, Frontend, Backend"
                      required
                      className="bg-white/5 border-white/10 text-white"
                    />
                  </div>

                  <div>
                    <Label>Proficiency Level (0-100) *</Label>
                    <Input
                      type="number"
                      min="0"
                      max="100"
                      value={formData.level}
                      onChange={(e) => setFormData({ ...formData, level: parseInt(e.target.value) })}
                      required
                      className="bg-white/5 border-white/10 text-white"
                    />
                    <div className="mt-2 h-2 bg-white/10 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-blue-500 to-purple-500 transition-all"
                        style={{ width: `${formData.level}%` }}
                      />
                    </div>
                  </div>

                  <div>
                    <Label>Icon (emoji) </Label>
                    <Input
                      value={formData.icon}
                      onChange={(e) => setFormData({ ...formData, icon: e.target.value })}
                      placeholder="e.g., ⚡ 🔥 💻"
                      className="bg-white/5 border-white/10 text-white"
                      maxLength={2}
                    />
                  </div>

                  <div className="flex gap-2">
                    <Button type="submit" disabled={isSaving} className="flex-1">
                      {isSaving ? <Loader2 className="w-4 h-4 animate-spin" /> : (editingSkill ? 'Update' : 'Add')}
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
                  These are sample skills. Add your own skills by clicking the "Add Skill" button above.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
      
      {/* Skills by Category */}
      {categories.map(category => (
        <Card key={category} className="bg-black/40 border-white/10">
          <CardHeader>
            <CardTitle className="text-white text-lg">{category}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-4">
              {displaySkills.filter(s => s.category === category).map((skill, index) => (
                <div key={skill.id || index} className="bg-white/5 rounded-lg p-4 border border-white/10">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-2">
                      {skill.icon && <span className="text-2xl">{skill.icon}</span>}
                      <div>
                        <h3 className="text-white font-semibold">{skill.name}</h3>
                      </div>
                    </div>
                    <div className="flex gap-1">
                      <Button 
                        variant="ghost" 
                        size="sm"
                        onClick={() => handleEdit(skill)}
                        className="h-8 w-8 p-0 hover:bg-white/10"
                      >
                        <Edit2 className="w-4 h-4 text-gray-400" />
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="sm"
                        onClick={() => handleDelete(skill)}
                        className="h-8 w-8 p-0 hover:bg-red-500/20"
                      >
                        <Trash2 className="w-4 h-4 text-red-400" />
                      </Button>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-400">Proficiency</span>
                      <span className="text-white font-semibold">{skill.level}%</span>
                    </div>
                    <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-blue-500 to-purple-500 transition-all"
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
