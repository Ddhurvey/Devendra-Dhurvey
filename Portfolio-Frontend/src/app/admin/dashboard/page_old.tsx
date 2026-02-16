'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { onAuthStateChanged } from 'firebase/auth'
import { collection, query, getDocs, doc, updateDoc, addDoc, deleteDoc, serverTimestamp, where, orderBy } from 'firebase/firestore'
import { auth, db } from '@/lib/firebase/config'
import { signOut, checkUserRole } from '@/lib/firebase/auth'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '@/components/ui/table'
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { 
  LogOut, 
  Users, 
  Shield, 
  UserPlus, 
  FileText, 
  Check, 
  X,
  Send,
  Trash2,
  Crown,
  GraduationCap,
  Briefcase,
  FolderGit2,
  BookOpen,
  Palette,
  Settings,
  Upload,
  Image as ImageIcon,
  Wand2
} from 'lucide-react'
import { motion } from 'framer-motion'
import { EducationManagerEnhanced } from '@/components/admin/EducationManagerEnhanced'
import { ExperienceManager } from '@/components/admin/ExperienceManager'
import { ProjectsManager } from '@/components/admin/ProjectsManager'
import { BlogManager } from '@/components/admin/BlogManager'
import { DesignSettings } from '@/components/admin/DesignSettings'
import { SiteSettings } from '@/components/admin/SiteSettings'
import { AnimationManager } from '@/components/admin/AnimationManager'
import { ResumeManager } from '@/components/admin/ResumeManager'
import { Toaster } from '@/components/ui/toaster'

interface User {
  uid: string
  email: string
  displayName: string
  photoURL: string
  role: 'user' | 'admin' | 'superadmin'
  createdAt: any
}

interface PostRequest {
  id: string
  fromUserId: string
  fromUserName: string
  toUserId: string
  toUserName: string
  postTitle: string
  postContent: string
  status: 'pending' | 'accepted' | 'rejected'
  createdAt: any
}

export default function AdminDashboard() {
  const router = useRouter()
  const [currentUser, setCurrentUser] = useState<any>(null)
  const [currentUserRole, setCurrentUserRole] = useState<string>('')
  const [users, setUsers] = useState<User[]>([])
  const [postRequests, setPostRequests] = useState<PostRequest[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [activeTab, setActiveTab] = useState<'users' | 'posts' | 'education' | 'experience' | 'projects' | 'blog' | 'resume' | 'design' | 'animations' | 'settings'>('users')
  
  // Post request form
  const [selectedUser, setSelectedUser] = useState('')
  const [postTitle, setPostTitle] = useState('')
  const [postContent, setPostContent] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (!user) {
        router.push('/admin')
        return
      }

      setCurrentUser(user)
      const role = await checkUserRole(user.uid)
      setCurrentUserRole(role)

      if (role !== 'admin' && role !== 'superadmin') {
        router.push('/admin')
        return
      }

      await loadData(user.uid, role)
      setIsLoading(false)
    })

    return () => unsubscribe()
  }, [router])

  const loadData = async (uid: string, role: string) => {
    try {
      // Load users (only superadmin can see all users)
      if (role === 'superadmin') {
        try {
          const usersQuery = query(collection(db, 'users'))
          const usersSnapshot = await getDocs(usersQuery)
          const usersData = usersSnapshot.docs.map(doc => ({
            uid: doc.id,
            ...doc.data()
          })) as User[]
          setUsers(usersData)
        } catch (error: any) {
          console.error('❌ Error loading users:', error)
          if (error.code === 'permission-denied' || error.message?.includes('insufficient permissions')) {
            alert('⚠️ FIRESTORE PERMISSION ERROR!\n\n📌 FIX STEPS:\n1. Open Firebase Console\n2. Go to Firestore Database → Rules tab\n3. Click PUBLISH button\n4. Refresh this page\n\n' + error.message)
          }
          setUsers([]) // Set empty array to prevent crash
        }
      }

      // Load post requests
      try {
        const postsQuery = query(
          collection(db, 'postRequests'),
          orderBy('createdAt', 'desc')
        )
        const postsSnapshot = await getDocs(postsQuery)
        const postsData = postsSnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        })) as PostRequest[]
        
        // Filter based on role
        const filteredPosts = role === 'superadmin' 
          ? postsData 
          : postsData.filter(p => p.toUserId === uid || p.fromUserId === uid)
        
        setPostRequests(filteredPosts)
      } catch (error) {
        console.error('❌ Error loading post requests:', error)
        setPostRequests([]) // Set empty array to prevent crash
      }
    } catch (error) {
      console.error('❌ Overall loadData error:', error)
    }
  }

  const handleSignOut = async () => {
    await signOut()
    router.push('/admin')
  }

  const handleRoleChange = async (userId: string, newRole: string) => {
    try {
      const userRef = doc(db, 'users', userId)
      await updateDoc(userRef, {
        role: newRole,
        updatedAt: serverTimestamp()
      })

      setUsers(users.map(u => 
        u.uid === userId ? { ...u, role: newRole as any } : u
      ))

      alert('User role updated successfully!')
    } catch (error) {
      console.error('Error updating role:', error)
      alert('Failed to update user role')
    }
  }

  const handleSendPostRequest = async () => {
    if (!selectedUser || !postTitle || !postContent) {
      alert('Please fill all fields')
      return
    }

    setIsSubmitting(true)

    try {
      const selectedUserData = users.find(u => u.uid === selectedUser)
      
      await addDoc(collection(db, 'postRequests'), {
        fromUserId: currentUser.uid,
        fromUserName: currentUser.displayName || currentUser.email,
        toUserId: selectedUser,
        toUserName: selectedUserData?.displayName || selectedUserData?.email,
        postTitle,
        postContent,
        status: 'pending',
        createdAt: serverTimestamp()
      })

      alert('Post request sent successfully!')
      setSelectedUser('')
      setPostTitle('')
      setPostContent('')
      
      // Reload data
      await loadData(currentUser.uid, currentUserRole)
    } catch (error) {
      console.error('Error sending post request:', error)
      alert('Failed to send post request')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handlePostRequestAction = async (requestId: string, action: 'accepted' | 'rejected') => {
    try {
      const requestRef = doc(db, 'postRequests', requestId)
      await updateDoc(requestRef, {
        status: action,
        updatedAt: serverTimestamp()
      })

      setPostRequests(postRequests.map(req =>
        req.id === requestId ? { ...req, status: action } : req
      ))

      alert(`Post request ${action}!`)
    } catch (error) {
      console.error('Error updating post request:', error)
      alert('Failed to update post request')
    }
  }

  const handleDeleteRequest = async (requestId: string) => {
    if (!confirm('Are you sure you want to delete this request?')) return

    try {
      await deleteDoc(doc(db, 'postRequests', requestId))
      setPostRequests(postRequests.filter(req => req.id !== requestId))
      alert('Request deleted successfully!')
    } catch (error) {
      console.error('Error deleting request:', error)
      alert('Failed to delete request')
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading dashboard...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 shadow-md sticky top-0 z-50">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <Shield className="w-8 h-8 text-primary" />
              <div>
                <h1 className="text-xl font-bold">Admin Dashboard</h1>
                <p className="text-xs text-muted-foreground">
                  {currentUserRole === 'superadmin' ? 'Super Admin' : 'Admin'} Panel
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <img 
                  src={currentUser?.photoURL} 
                  alt="Profile" 
                  className="w-8 h-8 rounded-full"
                />
                <div className="hidden md:block">
                  <p className="text-sm font-medium">{currentUser?.displayName}</p>
                  <p className="text-xs text-muted-foreground">{currentUser?.email}</p>
                </div>
              </div>
              <Button variant="outline" size="sm" onClick={handleSignOut}>
                <LogOut className="w-4 h-4 mr-2" />
                Sign Out
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        {/* Tabs */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 xl:grid-cols-10 gap-2 mb-6">
          <Button
            variant={activeTab === 'users' ? 'default' : 'outline'}
            onClick={() => setActiveTab('users')}
            disabled={currentUserRole !== 'superadmin'}
            className="w-full"
          >
            <Users className="w-4 h-4 mr-2" />
            Users
          </Button>
          <Button
            variant={activeTab === 'posts' ? 'default' : 'outline'}
            onClick={() => setActiveTab('posts')}
            className="w-full"
          >
            <FileText className="w-4 h-4 mr-2" />
            Posts
          </Button>
          <Button
            variant={activeTab === 'education' ? 'default' : 'outline'}
            onClick={() => setActiveTab('education')}
            className="w-full"
          >
            <GraduationCap className="w-4 h-4 mr-2" />
            Education
          </Button>
          <Button
            variant={activeTab === 'experience' ? 'default' : 'outline'}
            onClick={() => setActiveTab('experience')}
            className="w-full"
          >
            <Briefcase className="w-4 h-4 mr-2" />
            Experience
          </Button>
          <Button
            variant={activeTab === 'projects' ? 'default' : 'outline'}
            onClick={() => setActiveTab('projects')}
            className="w-full"
          >
            <FolderGit2 className="w-4 h-4 mr-2" />
            Projects
          </Button>
          <Button
            variant={activeTab === 'blog' ? 'default' : 'outline'}
            onClick={() => setActiveTab('blog')}
            className="w-full"
          >
            <BookOpen className="w-4 h-4 mr-2" />
            Blog
          </Button>
          <Button
            variant={activeTab === 'resume' ? 'default' : 'outline'}
            onClick={() => setActiveTab('resume')}
            className="w-full"
          >
            <FileText className="w-4 h-4 mr-2" />
            Resume
          </Button>
          <Button
            variant={activeTab === 'design' ? 'default' : 'outline'}
            onClick={() => setActiveTab('design')}
            className="w-full"
          >
            <Palette className="w-4 h-4 mr-2" />
            Design
          </Button>
          <Button
            variant={activeTab === 'animations' ? 'default' : 'outline'}
            onClick={() => setActiveTab('animations')}
            className="w-full"
          >
            <Wand2 className="w-4 h-4 mr-2" />
            Animations
          </Button>
          <Button
            variant={activeTab === 'settings' ? 'default' : 'outline'}
            onClick={() => setActiveTab('settings')}
            className="w-full"
          >
            <Settings className="w-4 h-4 mr-2" />
            Settings
          </Button>
        </div>

        {/* User Management Tab */}
        {activeTab === 'users' && currentUserRole === 'superadmin' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <Card>
              <CardHeader>
                <CardTitle>All Users</CardTitle>
                <CardDescription>
                  Manage user roles and permissions
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>User</TableHead>
                      <TableHead>Email</TableHead>
                      <TableHead>Role</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {users.map((user) => (
                      <TableRow key={user.uid}>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <img 
                              src={user.photoURL} 
                              alt={user.displayName}
                              className="w-8 h-8 rounded-full"
                            />
                            <span className="font-medium">{user.displayName}</span>
                            {user.role === 'superadmin' && (
                              <Crown className="w-4 h-4 text-yellow-500" />
                            )}
                          </div>
                        </TableCell>
                        <TableCell>{user.email}</TableCell>
                        <TableCell>
                          <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                            user.role === 'superadmin' 
                              ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
                              : user.role === 'admin'
                              ? 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'
                              : 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200'
                          }`}>
                            {user.role}
                          </span>
                        </TableCell>
                        <TableCell>
                          {user.uid !== currentUser?.uid && (
                            <Select
                              value={user.role}
                              onValueChange={(value) => handleRoleChange(user.uid, value)}
                            >
                              <SelectTrigger className="w-32">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="user">User</SelectItem>
                                <SelectItem value="admin">Admin</SelectItem>
                                <SelectItem value="superadmin">Super Admin</SelectItem>
                              </SelectContent>
                            </Select>
                          )}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </motion.div>
        )}

        {/* Post Requests Tab */}
        {activeTab === 'posts' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="space-y-6"
          >
            {/* Send Post Request (Super Admin Only) */}
            {currentUserRole === 'superadmin' && (
              <Card>
                <CardHeader>
                  <CardTitle>Send Post Request</CardTitle>
                  <CardDescription>
                    Request a user to create a post on your behalf
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label>Select User</Label>
                      <Select value={selectedUser} onValueChange={setSelectedUser}>
                        <SelectTrigger>
                          <SelectValue placeholder="Choose a user" />
                        </SelectTrigger>
                        <SelectContent>
                          {users.filter(u => u.uid !== currentUser?.uid).map(user => (
                            <SelectItem key={user.uid} value={user.uid}>
                              {user.displayName} ({user.email})
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label>Post Title</Label>
                      <Input
                        placeholder="Enter post title"
                        value={postTitle}
                        onChange={(e) => setPostTitle(e.target.value)}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label>Post Content</Label>
                      <Textarea
                        placeholder="Enter post content or description"
                        value={postContent}
                        onChange={(e) => setPostContent(e.target.value)}
                        rows={4}
                      />
                    </div>

                    <Button 
                      onClick={handleSendPostRequest}
                      disabled={isSubmitting}
                      className="w-full"
                    >
                      <Send className="w-4 h-4 mr-2" />
                      {isSubmitting ? 'Sending...' : 'Send Request'}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Post Requests List */}
            <Card>
              <CardHeader>
                <CardTitle>Post Requests</CardTitle>
                <CardDescription>
                  {currentUserRole === 'superadmin' 
                    ? 'All post requests in the system'
                    : 'Post requests sent to you'}
                </CardDescription>
              </CardHeader>
              <CardContent>
                {postRequests.length === 0 ? (
                  <p className="text-center text-muted-foreground py-8">
                    No post requests found
                  </p>
                ) : (
                  <div className="space-y-4">
                    {postRequests.map((request) => (
                      <div
                        key={request.id}
                        className="border rounded-lg p-4 space-y-3"
                      >
                        <div className="flex items-start justify-between">
                          <div className="space-y-1">
                            <h3 className="font-semibold text-lg">{request.postTitle}</h3>
                            <p className="text-sm text-muted-foreground">
                              From: {request.fromUserName} → To: {request.toUserName}
                            </p>
                          </div>
                          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                            request.status === 'pending'
                              ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
                              : request.status === 'accepted'
                              ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                              : 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
                          }`}>
                            {request.status}
                          </span>
                        </div>

                        <p className="text-sm">{request.postContent}</p>

                        {request.status === 'pending' && request.toUserId === currentUser?.uid && (
                          <div className="flex gap-2 pt-2">
                            <Button
                              size="sm"
                              onClick={() => handlePostRequestAction(request.id, 'accepted')}
                              className="flex-1"
                            >
                              <Check className="w-4 h-4 mr-2" />
                              Accept
                            </Button>
                            <Button
                              size="sm"
                              variant="destructive"
                              onClick={() => handlePostRequestAction(request.id, 'rejected')}
                              className="flex-1"
                            >
                              <X className="w-4 h-4 mr-2" />
                              Reject
                            </Button>
                          </div>
                        )}

                        {currentUserRole === 'superadmin' && (
                          <div className="pt-2">
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => handleDeleteRequest(request.id)}
                            >
                              <Trash2 className="w-4 h-4 mr-2" />
                              Delete
                            </Button>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </motion.div>
        )}

        {/* Education Tab */}
        {activeTab === 'education' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <EducationManagerEnhanced />
          </motion.div>
        )}

        {/* Experience Tab */}
        {activeTab === 'experience' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <ExperienceManager />
          </motion.div>
        )}

        {/* Projects Tab */}
        {activeTab === 'projects' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <ProjectsManager />
          </motion.div>
        )}

        {/* Blog Tab */}
        {activeTab === 'blog' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <BlogManager />
          </motion.div>
        )}

        {/* Resume Tab */}
        {activeTab === 'resume' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <ResumeManager />
          </motion.div>
        )}

        {/* Design Tab */}
        {activeTab === 'design' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <DesignSettings />
          </motion.div>
        )}

        {/* Animations Tab */}
        {activeTab === 'animations' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <AnimationManager />
          </motion.div>
        )}

        {/* Settings Tab */}
        {activeTab === 'settings' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <SiteSettings />
          </motion.div>
        )}
      </main>
      <Toaster />
    </div>
  )
}
