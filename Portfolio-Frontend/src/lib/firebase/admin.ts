// Admin Firestore Data Management Functions
import { 
  collection, 
  doc, 
  getDoc, 
  getDocs, 
  setDoc, 
  updateDoc, 
  deleteDoc,
  query,
  orderBy,
  serverTimestamp 
} from 'firebase/firestore'
import { 
  ref, 
  uploadBytes, 
  getDownloadURL, 
  deleteObject 
} from 'firebase/storage'
import { db, storage } from './config'

// Settings Management
export const getSettings = async () => {
  try {
    const settingsDoc = await getDoc(doc(db, 'settings', 'siteSettings'))
    return settingsDoc.exists() ? settingsDoc.data() : null
  } catch (error) {
    console.error('Error getting settings:', error)
    throw error
  }
}

export const updateSettings = async (settings: any) => {
  try {
    await setDoc(doc(db, 'settings', 'siteSettings'), {
      ...settings,
      updatedAt: serverTimestamp()
    }, { merge: true })
  } catch (error) {
    console.error('Error updating settings:', error)
    throw error
  }
}

// Image Upload
export const uploadImage = async (file: File, path: string): Promise<string> => {
  try {
    const fileRef = ref(storage, `${path}/${Date.now()}_${file.name}`)
    await uploadBytes(fileRef, file)
    const url = await getDownloadURL(fileRef)
    return url
  } catch (error) {
    console.error('Error uploading image:', error)
    throw error
  }
}

// Delete Image
export const deleteImage = async (url: string) => {
  try {
    const fileRef = ref(storage, url)
    await deleteObject(fileRef)
  } catch (error) {
    console.error('Error deleting image:', error)
    throw error
  }
}

// Education Management
export const getEducation = async () => {
  try {
    const q = query(collection(db, 'education'), orderBy('startDate', 'desc'))
    const snapshot = await getDocs(q)
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }))
  } catch (error) {
    console.error('Error getting education:', error)
    throw error
  }
}

export const addEducation = async (education: any) => {
  try {
    const docRef = doc(collection(db, 'education'))
    await setDoc(docRef, {
      ...education,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    })
    return docRef.id
  } catch (error) {
    console.error('Error adding education:', error)
    throw error
  }
}

export const updateEducation = async (id: string, education: any) => {
  try {
    await updateDoc(doc(db, 'education', id), {
      ...education,
      updatedAt: serverTimestamp()
    })
  } catch (error) {
    console.error('Error updating education:', error)
    throw error
  }
}

export const deleteEducation = async (id: string) => {
  try {
    await deleteDoc(doc(db, 'education', id))
  } catch (error) {
    console.error('Error deleting education:', error)
    throw error
  }
}

// Experience Management
export const getExperience = async () => {
  try {
    const q = query(collection(db, 'experience'), orderBy('startDate', 'desc'))
    const snapshot = await getDocs(q)
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }))
  } catch (error) {
    console.error('Error getting experience:', error)
    throw error
  }
}

export const addExperience = async (experience: any) => {
  try {
    const docRef = doc(collection(db, 'experience'))
    await setDoc(docRef, {
      ...experience,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    })
    return docRef.id
  } catch (error) {
    console.error('Error adding experience:', error)
    throw error
  }
}

export const updateExperience = async (id: string, experience: any) => {
  try {
    await updateDoc(doc(db, 'experience', id), {
      ...experience,
      updatedAt: serverTimestamp()
    })
  } catch (error) {
    console.error('Error updating experience:', error)
    throw error
  }
}

export const deleteExperience = async (id: string) => {
  try {
    await deleteDoc(doc(db, 'experience', id))
  } catch (error) {
    console.error('Error deleting experience:', error)
    throw error
  }
}

// Projects Management
export const getProjects = async () => {
  try {
    const snapshot = await getDocs(collection(db, 'projects'))
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }))
  } catch (error) {
    console.error('Error getting projects:', error)
    throw error
  }
}

export const addProject = async (project: any) => {
  try {
    const docRef = doc(collection(db, 'projects'))
    await setDoc(docRef, {
      ...project,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    })
    return docRef.id
  } catch (error) {
    console.error('Error adding project:', error)
    throw error
  }
}

export const updateProject = async (id: string, project: any) => {
  try {
    await updateDoc(doc(db, 'projects', id), {
      ...project,
      updatedAt: serverTimestamp()
    })
  } catch (error) {
    console.error('Error updating project:', error)
    throw error
  }
}

export const deleteProject = async (id: string) => {
  try {
    await deleteDoc(doc(db, 'projects', id))
  } catch (error) {
    console.error('Error deleting project:', error)
    throw error
  }
}

// Blog Posts Management
export const getBlogPosts = async () => {
  try {
    const q = query(collection(db, 'blogPosts'), orderBy('date', 'desc'))
    const snapshot = await getDocs(q)
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }))
  } catch (error) {
    console.error('Error getting blog posts:', error)
    throw error
  }
}

export const addBlogPost = async (post: any) => {
  try {
    const docRef = doc(collection(db, 'blogPosts'))
    await setDoc(docRef, {
      ...post,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    })
    return docRef.id
  } catch (error) {
    console.error('Error adding blog post:', error)
    throw error
  }
}

export const updateBlogPost = async (id: string, post: any) => {
  try {
    await updateDoc(doc(db, 'blogPosts', id), {
      ...post,
      updatedAt: serverTimestamp()
    })
  } catch (error) {
    console.error('Error updating blog post:', error)
    throw error
  }
}

export const deleteBlogPost = async (id: string) => {
  try {
    await deleteDoc(doc(db, 'blogPosts', id))
  } catch (error) {
    console.error('Error deleting blog post:', error)
    throw error
  }
}

// Skills Management
export const getSkills = async () => {
  try {
    const snapshot = await getDocs(collection(db, 'skills'))
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }))
  } catch (error) {
    console.error('Error getting skills:', error)
    throw error
  }
}

export const updateSkills = async (skills: any[]) => {
  try {
    const batch = skills.map(skill => 
      setDoc(doc(db, 'skills', skill.id || doc(collection(db, 'skills')).id), {
        ...skill,
        updatedAt: serverTimestamp()
      })
    )
    await Promise.all(batch)
  } catch (error) {
    console.error('Error updating skills:', error)
    throw error
  }
}

// Services Management
export const getServices = async () => {
  try {
    const snapshot = await getDocs(collection(db, 'services'))
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }))
  } catch (error) {
    console.error('Error getting services:', error)
    throw error
  }
}

export const updateServices = async (services: any[]) => {
  try {
    const batch = services.map(service => 
      setDoc(doc(db, 'services', service.id || doc(collection(db, 'services')).id), {
        ...service,
        updatedAt: serverTimestamp()
      })
    )
    await Promise.all(batch)
  } catch (error) {
    console.error('Error updating services:', error)
    throw error
  }
}
