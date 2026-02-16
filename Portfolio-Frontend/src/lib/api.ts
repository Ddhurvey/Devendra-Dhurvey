const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000'

async function apiCall(endpoint: string, options: RequestInit = {}) {
  const response = await fetch(`${API_URL}${endpoint}`, {
    headers: { 'Content-Type': 'application/json', ...options.headers },
    ...options,
  })
  if (!response.ok) throw new Error(`API Error: ${response.statusText}`)
  return response.json()
}

export const getProjects = () => apiCall('/api/projects')
export const getServices = () => apiCall('/api/services')
export const getSkills = () => apiCall('/api/skills')
export const submitContactForm = (data: any) => 
  apiCall('/api/contact', { method: 'POST', body: JSON.stringify(data) })
