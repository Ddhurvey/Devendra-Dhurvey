"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import {
  getExperience,
  addExperience,
  updateExperience,
  deleteExperience,
  uploadImage,
} from "@/lib/firebase/admin";
import {
  Plus,
  Edit2,
  Trash2,
  Upload,
  Loader2,
  Link as LinkIcon,
  X,
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface Experience {
  id?: string;
  company: string;
  position: string;
  startDate: string;
  endDate: string;
  location: string;
  logo?: string;
  description: string;
  responsibilities: string[];
}

const defaultExperience: Experience[] = [
  {
    id: "demo-1",
    company: "Indimums",
    position: "E-commerce Operations Specialist",
    startDate: "2026-01",
    endDate: "Present",
    location: "",
    description:
      "Working in e-commerce operations, contributing to digital commerce workflows.",
    logo: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=200",
    responsibilities: [],
  },
  {
    id: "demo-2",
    company: "Navgurukul",
    position: "Student & Web Developer",
    startDate: "2025-01",
    endDate: "Present",
    location: "",
    description:
      "Building responsive websites and learning full-stack development through real-world projects.",
    logo: "https://images.unsplash.com/photo-1516321497487-e288fb19713f?w=200",
    responsibilities: [],
  },
];

export function ExperienceManager() {
  const [experience, setExperience] = useState<Experience[]>([]);
  const [displayExperience, setDisplayExperience] =
    useState<Experience[]>(defaultExperience);
  const [showingDemo, setShowingDemo] = useState(true);
  const [isLoading, setIsLoading] = useState(true);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [logoFile, setLogoFile] = useState<File | null>(null);
  const [logoPreview, setLogoPreview] = useState<string>("");
  const [uploadMethod, setUploadMethod] = useState<"upload" | "url">("upload");
  const { toast } = useToast();

  const [formData, setFormData] = useState<Experience>({
    company: "",
    position: "",
    startDate: "",
    endDate: "",
    location: "",
    logo: "",
    description: "",
    responsibilities: [""],
  });

  useEffect(() => {
    loadExperience();
  }, []);

  const loadExperience = async () => {
    try {
      const data = await getExperience();
      if (data && data.length > 0) {
        setExperience(data as Experience[]);
        setDisplayExperience(data as Experience[]);
        setShowingDemo(false);
        toast({
          title: "✅ Firebase Data Loaded",
          description: `${data.length} experience entries from database`,
        });
      } else {
        // Use default data if Firebase is empty
        setDisplayExperience(defaultExperience);
        setShowingDemo(true);
        toast({
          title: "✅ Experience Loaded",
          description: `Showing ${defaultExperience.length} experience entries from your profile`,
        });
      }
    } catch (error) {
      // Use default data on error
      setDisplayExperience(defaultExperience);
      setShowingDemo(true);
      toast({
        title: "✅ Experience Loaded",
        description: `Showing ${defaultExperience.length} experience entries from your profile`,
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setLogoFile(file);
      setLogoPreview(URL.createObjectURL(file));
    }
  };

  const handleAddResponsibility = () => {
    setFormData({
      ...formData,
      responsibilities: [...formData.responsibilities, ""],
    });
  };

  const handleRemoveResponsibility = (index: number) => {
    const newResponsibilities = formData.responsibilities.filter(
      (_, i) => i !== index,
    );
    setFormData({ ...formData, responsibilities: newResponsibilities });
  };

  const handleResponsibilityChange = (index: number, value: string) => {
    const newResponsibilities = [...formData.responsibilities];
    newResponsibilities[index] = value;
    setFormData({ ...formData, responsibilities: newResponsibilities });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      let logoUrl = formData.logo;

      if (logoFile && uploadMethod === "upload") {
        toast({
          title: "⏳ Uploading logo...",
          description: "Please wait",
        });
        logoUrl = await uploadImage(logoFile, "company-logos");
      }

      const dataToSave = {
        ...formData,
        logo: logoUrl,
        responsibilities: formData.responsibilities.filter(
          (r) => r.trim() !== "",
        ),
      };

      if (editingId) {
        await updateExperience(editingId, dataToSave);
        toast({
          title: "✅ Updated",
          description: `${formData.company} updated successfully`,
        });
      } else {
        await addExperience(dataToSave);
        toast({
          title: "✅ Added",
          description: `${formData.company} added successfully`,
        });
      }

      await loadExperience();
      setIsDialogOpen(false);
      resetForm();
    } catch (error) {
      toast({
        title: "❌ Error",
        description: "Failed to save experience",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleEdit = (exp: Experience) => {
    setFormData(exp);
    // Create new entry for demo items instead of updating
    if (exp.id && exp.id.startsWith("demo-")) {
      setEditingId(null);
    } else {
      setEditingId(exp.id || null);
    }
    setLogoPreview(exp.logo || "");
    // Auto-select URL tab if logo is a URL
    if (
      exp.logo &&
      (exp.logo.startsWith("http") || exp.logo.startsWith("https"))
    ) {
      setUploadMethod("url");
    } else {
      setUploadMethod("upload");
    }
    setIsDialogOpen(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this experience entry?"))
      return;

    try {
      await deleteExperience(id);
      await loadExperience();
      toast({
        title: "✅ Deleted",
        description: "Experience deleted successfully",
      });
    } catch (error) {
      toast({
        title: "❌ Error",
        description: "Failed to delete experience",
        variant: "destructive",
      });
    }
  };

  const resetForm = () => {
    setFormData({
      company: "",
      position: "",
      startDate: "",
      endDate: "",
      location: "",
      logo: "",
      description: "",
      responsibilities: [""],
    });
    setEditingId(null);
    setLogoFile(null);
    setLogoPreview("");
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Experience Management</CardTitle>
            <CardDescription>
              Manage your work experience with company logos
            </CardDescription>
          </div>
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button onClick={resetForm}>
                <Plus className="w-4 h-4 mr-2" />
                Add Experience
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>
                  {editingId ? "Edit" : "Add"} Experience
                </DialogTitle>
                <DialogDescription>
                  Fill in the work experience details below
                </DialogDescription>
              </DialogHeader>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Company Name *</Label>
                    <Input
                      required
                      value={formData.company}
                      onChange={(e) =>
                        setFormData({ ...formData, company: e.target.value })
                      }
                      placeholder="e.g., Indimums"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>Position *</Label>
                    <Input
                      required
                      value={formData.position}
                      onChange={(e) =>
                        setFormData({ ...formData, position: e.target.value })
                      }
                      placeholder="e.g., Full Stack Developer"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>Location</Label>
                    <Input
                      value={formData.location}
                      onChange={(e) =>
                        setFormData({ ...formData, location: e.target.value })
                      }
                      placeholder="e.g., Remote"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>Start Date *</Label>
                    <Input
                      required
                      type="month"
                      value={formData.startDate}
                      onChange={(e) =>
                        setFormData({ ...formData, startDate: e.target.value })
                      }
                    />
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <Label>End Date</Label>
                      <div className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          id="current-role"
                          className="w-4 h-4 rounded border-gray-300 text-primary focus:ring-primary"
                          checked={formData.endDate === "Present"}
                          onChange={(e) => {
                            setFormData({
                              ...formData,
                              endDate: e.target.checked ? "Present" : "",
                            });
                          }}
                        />
                        <label
                          htmlFor="current-role"
                          className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                        >
                          Present
                        </label>
                      </div>
                    </div>
                    <Input
                      type="month"
                      value={
                        formData.endDate === "Present" ? "" : formData.endDate
                      }
                      onChange={(e) =>
                        setFormData({ ...formData, endDate: e.target.value })
                      }
                      placeholder="Select date"
                      disabled={formData.endDate === "Present"}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Company Logo</Label>
                  <Tabs
                    value={uploadMethod}
                    onValueChange={(val) =>
                      setUploadMethod(val as "upload" | "url")
                    }
                    className="w-full"
                  >
                    <TabsList className="grid w-full grid-cols-2 mb-2">
                      <TabsTrigger value="upload">
                        <Upload className="w-4 h-4 mr-2" />
                        Upload File
                      </TabsTrigger>
                      <TabsTrigger value="url">
                        <LinkIcon className="w-4 h-4 mr-2" />
                        Image URL
                      </TabsTrigger>
                    </TabsList>

                    <TabsContent value="upload">
                      <div className="flex items-center gap-4">
                        <Input
                          type="file"
                          accept="image/*"
                          onChange={handleLogoChange}
                          className="flex-1"
                        />
                        {logoPreview && uploadMethod === "upload" && (
                          <img
                            src={logoPreview}
                            alt="Logo preview"
                            className="w-16 h-16 object-contain rounded border"
                          />
                        )}
                      </div>
                    </TabsContent>

                    <TabsContent value="url">
                      <div className="space-y-2">
                        <Input
                          type="url"
                          placeholder="https://example.com/logo.png"
                          value={formData.logo || ""}
                          onChange={(e) => {
                            setFormData({ ...formData, logo: e.target.value });
                            setLogoPreview(e.target.value);
                          }}
                        />
                        {formData.logo && (
                          <img
                            src={formData.logo}
                            alt="Logo preview"
                            className="w-16 h-16 object-contain rounded border mx-auto"
                            onError={(e) => {
                              e.currentTarget.src =
                                'data:image/svg+xml,<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"100\" height=\"100\"><text x=\"50%\" y=\"50%\" text-anchor=\"middle\" dy=\".3em\" fill=\"%23999\">Invalid</text></svg>';
                            }}
                          />
                        )}
                      </div>
                    </TabsContent>
                  </Tabs>
                </div>

                <div className="space-y-2">
                  <Label>Description</Label>
                  <Textarea
                    value={formData.description}
                    onChange={(e) =>
                      setFormData({ ...formData, description: e.target.value })
                    }
                    placeholder="Brief overview of your role and achievements"
                    rows={3}
                  />
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label>Key Responsibilities</Label>
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      onClick={handleAddResponsibility}
                    >
                      <Plus className="w-4 h-4 mr-1" />
                      Add
                    </Button>
                  </div>
                  <div className="space-y-2">
                    {formData.responsibilities.map((resp, index) => (
                      <div key={index} className="flex gap-2">
                        <Input
                          value={resp}
                          onChange={(e) =>
                            handleResponsibilityChange(index, e.target.value)
                          }
                          placeholder="e.g., Developed REST APIs"
                          className="flex-1"
                        />
                        {formData.responsibilities.length > 1 && (
                          <Button
                            type="button"
                            size="sm"
                            variant="destructive"
                            onClick={() => handleRemoveResponsibility(index)}
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex gap-2 pt-4">
                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex-1"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        Saving...
                      </>
                    ) : (
                      "Save Experience"
                    )}
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setIsDialogOpen(false)}
                  >
                    Cancel
                  </Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>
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
                  These are sample experience entries. Add your own experience
                  by clicking the "Add Experience" button above.
                </p>
              </div>
            </div>
          </div>
        )}

        {displayExperience.length === 0 ? (
          <p className="text-center text-muted-foreground py-8">
            No experience entries yet. Click "Add Experience" to get started.
          </p>
        ) : (
          <div className="space-y-4">
            {displayExperience.map((exp) => (
              <div
                key={exp.id}
                className="border rounded-lg p-4 hover:bg-accent/50 transition-colors"
              >
                <div className="flex items-start gap-4">
                  {exp.logo && (
                    <img
                      src={exp.logo}
                      alt={exp.company}
                      className="w-16 h-16 object-contain rounded border"
                    />
                  )}
                  <div className="flex-1">
                    <h3 className="font-semibold text-lg">{exp.position}</h3>
                    <p className="text-primary font-medium">{exp.company}</p>
                    <p className="text-sm text-muted-foreground">
                      {exp.location}
                    </p>
                    <p className="text-sm text-muted-foreground mt-1">
                      {exp.startDate} - {exp.endDate || "Present"}
                    </p>
                    {exp.description && (
                      <p className="text-sm mt-2">{exp.description}</p>
                    )}
                    {exp.responsibilities &&
                      exp.responsibilities.length > 0 && (
                        <ul className="text-sm mt-2 space-y-1">
                          {exp.responsibilities.map((resp, i) => (
                            <li key={i} className="flex items-start gap-2">
                              <span className="text-primary mt-1">•</span>
                              <span>{resp}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                  </div>
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleEdit(exp)}
                    >
                      <Edit2 className="w-4 h-4" />
                    </Button>
                    <Button
                      size="sm"
                      variant="destructive"
                      onClick={() => handleDelete(exp.id!)}
                    >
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
  );
}
