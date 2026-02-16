'use client'

import { useEffect, useState, ReactNode } from 'react'
import { doc, getDoc } from 'firebase/firestore'
import { db } from '@/lib/firebase/config'

interface AnimationSettings {
  [elementType: string]: {
    entrance: string
    entranceDuration: number
    entranceDelay: number
    hover: string
    continuous: string
    enabled: boolean
  }
}

interface AnimationWrapperProps {
  children: ReactNode
  elementType: 'heading' | 'text' | 'button' | 'card' | 'image' | 'icon' | 'link' | 'input' | 'section' | 'container'
  className?: string
}

export function AnimationWrapper({ children, elementType, className = '' }: AnimationWrapperProps) {
  const [animationClasses, setAnimationClasses] = useState('')

  useEffect(() => {
    const loadAnimations = async () => {
      try {
        const settingsRef = doc(db, 'settings', 'siteSettings')
        const settingsSnap = await getDoc(settingsRef)
        
        if (settingsSnap.exists()) {
          const data = settingsSnap.data()
          const elementSettings = data.animationSettings?.[elementType]
          
          if (elementSettings?.enabled) {
            const classes = []
            
            // Entrance animation
            if (elementSettings.entrance && elementSettings.entrance !== 'none') {
              classes.push(`animate-${elementSettings.entrance}`)
              
              // Duration
              if (elementSettings.entranceDuration) {
                const duration = Math.round(elementSettings.entranceDuration * 1000)
                classes.push(`animate-duration-${duration}`)
              }
              
              // Delay
              if (elementSettings.entranceDelay > 0) {
                const delay = Math.round(elementSettings.entranceDelay * 1000)
                classes.push(`animate-delay-${delay}`)
              }
            }
            
            // Hover animation
            if (elementSettings.hover && elementSettings.hover !== 'none') {
              classes.push(`hover:${elementSettings.hover}`)
            }
            
            // Continuous animation
            if (elementSettings.continuous && elementSettings.continuous !== 'none') {
              classes.push(`animate-${elementSettings.continuous}`)
            }
            
            setAnimationClasses(classes.join(' '))
          }
        }
      } catch (error) {
        console.error('Error loading animation settings:', error)
      }
    }

    loadAnimations()
  }, [elementType])

  return (
    <div className={`${animationClasses} ${className}`.trim()}>
      {children}
    </div>
  )
}
