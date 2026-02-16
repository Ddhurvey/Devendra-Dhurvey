'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Input } from '@/components/ui/input'
import { getSettings, updateSettings } from '@/lib/firebase/admin'
import { Loader2, Wand2, Play } from 'lucide-react'

// Animation types available
const animationTypes = {
  entrance: [
    { value: 'fadeIn', label: 'Fade In', description: 'Gradually appears' },
    { value: 'fadeInUp', label: 'Fade In Up', description: 'Slides up while fading in' },
    { value: 'fadeInDown', label: 'Fade In Down', description: 'Slides down while fading in' },
    { value: 'fadeInLeft', label: 'Fade In Left', description: 'Slides from left while fading in' },
    { value: 'fadeInRight', label: 'Fade In Right', description: 'Slides from right while fading in' },
    { value: 'zoomIn', label: 'Zoom In', description: 'Scales up from small' },
    { value: 'zoomInUp', label: 'Zoom In Up', description: 'Scales up while sliding up' },
    { value: 'bounceIn', label: 'Bounce In', description: 'Bounces into view' },
    { value: 'slideInUp', label: 'Slide In Up', description: 'Slides up into view' },
    { value: 'slideInDown', label: 'Slide In Down', description: 'Slides down into view' },
    { value: 'slideInLeft', label: 'Slide In Left', description: 'Slides from left' },
    { value: 'slideInRight', label: 'Slide In Right', description: 'Slides from right' },
    { value: 'rotateIn', label: 'Rotate In', description: 'Rotates while appearing' },
    { value: 'flipInX', label: 'Flip In X', description: 'Flips horizontally' },
    { value: 'flipInY', label: 'Flip In Y', description: 'Flips vertically' },
  ],
  hover: [
    { value: 'scale', label: 'Scale', description: 'Grows on hover' },
    { value: 'scaleDown', label: 'Scale Down', description: 'Shrinks on hover' },
    { value: 'pulse', label: 'Pulse', description: 'Pulses on hover' },
    { value: 'wobble', label: 'Wobble', description: 'Wobbles on hover' },
    { value: 'shake', label: 'Shake', description: 'Shakes on hover' },
    { value: 'swing', label: 'Swing', description: 'Swings on hover' },
    { value: 'tada', label: 'Tada', description: 'Tada effect on hover' },
    { value: 'bounce', label: 'Bounce', description: 'Bounces on hover' },
    { value: 'float', label: 'Float', description: 'Floats up on hover' },
    { value: 'sink', label: 'Sink', description: 'Sinks down on hover' },
    { value: 'glow', label: 'Glow', description: 'Glows on hover' },
    { value: 'shadow', label: 'Shadow', description: 'Shadow grows on hover' },
    { value: 'grow-rotate', label: 'Grow & Rotate', description: 'Grows and rotates' },
  ],
  continuous: [
    { value: 'floating', label: 'Floating', description: 'Continuously floats up and down' },
    { value: 'rotating', label: 'Rotating', description: 'Continuously rotates' },
    { value: 'pulsing', label: 'Pulsing', description: 'Continuously pulses' },
    { value: 'breathing', label: 'Breathing', description: 'Breathing effect' },
    { value: 'wiggle', label: 'Wiggle', description: 'Continuously wiggles' },
    { value: 'swing-continuous', label: 'Swing', description: 'Continuously swings' },
  ]
}

const elementTypes = [
  { value: 'heading', label: 'Headings (H1, H2, H3)', selector: 'h1, h2, h3' },
  { value: 'text', label: 'Text Paragraphs', selector: 'p' },
  { value: 'button', label: 'Buttons', selector: 'button, .btn' },
  { value: 'card', label: 'Cards/Boxes', selector: '.card, [class*="card"]' },
  { value: 'image', label: 'Images', selector: 'img' },
  { value: 'icon', label: 'Icons', selector: 'svg, [class*="icon"]' },
  { value: 'link', label: 'Links', selector: 'a' },
  { value: 'input', label: 'Input Fields', selector: 'input, textarea' },
  { value: 'section', label: 'Sections', selector: 'section' },
  { value: 'container', label: 'Containers', selector: '[class*="container"]' },
]

interface AnimationSettings {
  [key: string]: {
    entrance: string
    entranceDuration: number
    entranceDelay: number
    hover: string
    continuous: string
    enabled: boolean
  }
}

export function AnimationManager() {
  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const [isPreviewing, setIsPreviewing] = useState(false)
  const [previewElement, setPreviewElement] = useState<string>('')
  
  const [settings, setSettings] = useState<AnimationSettings>({
    heading: {
      entrance: 'fadeInUp',
      entranceDuration: 0.6,
      entranceDelay: 0,
      hover: 'scale',
      continuous: 'none',
      enabled: true
    },
    text: {
      entrance: 'fadeIn',
      entranceDuration: 0.5,
      entranceDelay: 0.1,
      hover: 'none',
      continuous: 'none',
      enabled: true
    },
    button: {
      entrance: 'fadeInUp',
      entranceDuration: 0.5,
      entranceDelay: 0.2,
      hover: 'scale',
      continuous: 'none',
      enabled: true
    },
    card: {
      entrance: 'fadeInUp',
      entranceDuration: 0.6,
      entranceDelay: 0,
      hover: 'float',
      continuous: 'none',
      enabled: true
    },
    image: {
      entrance: 'zoomIn',
      entranceDuration: 0.7,
      entranceDelay: 0,
      hover: 'scale',
      continuous: 'none',
      enabled: true
    },
    icon: {
      entrance: 'fadeIn',
      entranceDuration: 0.4,
      entranceDelay: 0,
      hover: 'bounce',
      continuous: 'none',
      enabled: true
    },
    link: {
      entrance: 'fadeIn',
      entranceDuration: 0.4,
      entranceDelay: 0,
      hover: 'glow',
      continuous: 'none',
      enabled: true
    },
    input: {
      entrance: 'fadeInUp',
      entranceDuration: 0.5,
      entranceDelay: 0,
      hover: 'glow',
      continuous: 'none',
      enabled: true
    }
  })

  useEffect(() => {
    loadSettings()
  }, [])

  const loadSettings = async () => {
    try {
      const data = await getSettings()
      if (data && data.animationSettings) {
        setSettings(data.animationSettings as AnimationSettings)
      }
    } catch (error) {
      console.error('Failed to load animation settings')
    } finally {
      setIsLoading(false)
    }
  }

  const handleSave = async () => {
    setIsSaving(true)
    try {
      await updateSettings({
        animationSettings: settings
      })
      alert('Animation settings saved successfully!')
      // Generate CSS file for animations
      generateAnimationCSS()
    } catch (error) {
      alert('Failed to save animation settings')
    } finally {
      setIsSaving(false)
    }
  }

  const generateAnimationCSS = () => {
    // This would generate the CSS classes based on settings
    // For now, we'll store in Firestore and apply via className
    console.log('Animation CSS generated', settings)
  }

  const previewAnimation = (elementType: string) => {
    setIsPreviewing(true)
    setPreviewElement(elementType)
    setTimeout(() => {
      setIsPreviewing(false)
      setPreviewElement('')
    }, 2000)
  }

  const updateElementSetting = (elementType: string, key: string, value: any) => {
    setSettings({
      ...settings,
      [elementType]: {
        ...settings[elementType],
        [key]: value
      }
    })
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Wand2 className="w-5 h-5" />
            Animation Manager
          </CardTitle>
          <CardDescription>
            Control animations for every element on your site - like WordPress Elementor!
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-6">
          <div className="bg-blue-50 dark:bg-blue-950 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
            <p className="text-sm text-blue-800 dark:text-blue-200">
              <strong>💡 Pro Tip:</strong> Select entrance animations (when element appears), 
              hover animations (on mouse over), and continuous animations (always running).
            </p>
          </div>

          {elementTypes.map((elementType) => {
            const elementSettings = settings[elementType.value] || {
              entrance: 'fadeIn',
              entranceDuration: 0.5,
              entranceDelay: 0,
              hover: 'none',
              continuous: 'none',
              enabled: true
            }

            return (
              <Card key={elementType.value} className={!elementSettings.enabled ? 'opacity-50' : ''}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="text-lg">{elementType.label}</CardTitle>
                      <CardDescription className="text-xs">
                        Selector: <code className="bg-muted px-1 rounded">{elementType.selector}</code>
                      </CardDescription>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => previewAnimation(elementType.value)}
                        disabled={isPreviewing}
                      >
                        <Play className="w-4 h-4 mr-1" />
                        Preview
                      </Button>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={elementSettings.enabled}
                          onChange={(e) => updateElementSetting(elementType.value, 'enabled', e.target.checked)}
                          className="w-4 h-4"
                        />
                        <span className="text-sm">Enable</span>
                      </label>
                    </div>
                  </div>
                </CardHeader>

                {elementSettings.enabled && (
                  <CardContent className="space-y-4">
                    {/* Preview Box */}
                    {isPreviewing && previewElement === elementType.value && (
                      <div className="border-2 border-dashed border-primary rounded-lg p-6 bg-primary/5">
                        <div 
                          className={`
                            transition-all duration-500
                            ${elementSettings.entrance === 'fadeIn' ? 'animate-fadeIn' : ''}
                            ${elementSettings.entrance === 'fadeInUp' ? 'animate-fadeInUp' : ''}
                            ${elementSettings.entrance === 'fadeInDown' ? 'animate-fadeInDown' : ''}
                            ${elementSettings.entrance === 'fadeInLeft' ? 'animate-fadeInLeft' : ''}
                            ${elementSettings.entrance === 'fadeInRight' ? 'animate-fadeInRight' : ''}
                            ${elementSettings.entrance === 'zoomIn' ? 'animate-zoomIn' : ''}
                            ${elementSettings.entrance === 'slideInUp' ? 'animate-slideInUp' : ''}
                            ${elementSettings.entrance === 'bounceIn' ? 'animate-bounceIn' : ''}
                          `}
                        >
                          <p className="text-center text-sm font-medium">
                            {elementType.label} Preview
                          </p>
                        </div>
                      </div>
                    )}

                    {/* Entrance Animation */}
                    <div className="grid md:grid-cols-3 gap-4">
                      <div className="space-y-2">
                        <Label>Entrance Animation</Label>
                        <Select 
                          value={elementSettings.entrance} 
                          onValueChange={(value) => updateElementSetting(elementType.value, 'entrance', value)}
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="none">None</SelectItem>
                            {animationTypes.entrance.map(anim => (
                              <SelectItem key={anim.value} value={anim.value}>
                                {anim.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <p className="text-xs text-muted-foreground">
                          {animationTypes.entrance.find(a => a.value === elementSettings.entrance)?.description}
                        </p>
                      </div>

                      <div className="space-y-2">
                        <Label>Duration (seconds)</Label>
                        <Input
                          type="number"
                          step="0.1"
                          min="0.1"
                          max="3"
                          value={elementSettings.entranceDuration}
                          onChange={(e) => updateElementSetting(elementType.value, 'entranceDuration', parseFloat(e.target.value))}
                        />
                      </div>

                      <div className="space-y-2">
                        <Label>Delay (seconds)</Label>
                        <Input
                          type="number"
                          step="0.1"
                          min="0"
                          max="2"
                          value={elementSettings.entranceDelay}
                          onChange={(e) => updateElementSetting(elementType.value, 'entranceDelay', parseFloat(e.target.value))}
                        />
                      </div>
                    </div>

                    {/* Hover Animation */}
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>Hover Animation</Label>
                        <Select 
                          value={elementSettings.hover} 
                          onValueChange={(value) => updateElementSetting(elementType.value, 'hover', value)}
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="none">None</SelectItem>
                            {animationTypes.hover.map(anim => (
                              <SelectItem key={anim.value} value={anim.value}>
                                {anim.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <p className="text-xs text-muted-foreground">
                          {animationTypes.hover.find(a => a.value === elementSettings.hover)?.description}
                        </p>
                      </div>

                      {/* Continuous Animation */}
                      <div className="space-y-2">
                        <Label>Continuous Animation</Label>
                        <Select 
                          value={elementSettings.continuous} 
                          onValueChange={(value) => updateElementSetting(elementType.value, 'continuous', value)}
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="none">None</SelectItem>
                            {animationTypes.continuous.map(anim => (
                              <SelectItem key={anim.value} value={anim.value}>
                                {anim.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <p className="text-xs text-muted-foreground">
                          {animationTypes.continuous.find(a => a.value === elementSettings.continuous)?.description}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                )}
              </Card>
            )
          })}

          {/* Save Button */}
          <div className="flex justify-end pt-4">
            <Button onClick={handleSave} disabled={isSaving} size="lg">
              {isSaving ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Saving...
                </>
              ) : (
                <>
                  <Wand2 className="w-4 h-4 mr-2" />
                  Save Animation Settings
                </>
              )}
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Instructions Card */}
      <Card>
        <CardHeader>
          <CardTitle>How to Use</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-sm">
          <div>
            <strong>1. Entrance Animations:</strong> Plays when element first appears on screen
          </div>
          <div>
            <strong>2. Hover Animations:</strong> Plays when user hovers over element
          </div>
          <div>
            <strong>3. Continuous Animations:</strong> Always running in background
          </div>
          <div>
            <strong>4. Duration:</strong> How long animation takes to complete
          </div>
          <div>
            <strong>5. Delay:</strong> Wait time before animation starts
          </div>
          <div className="pt-2 border-t">
            <strong>💡 Best Practices:</strong>
            <ul className="list-disc list-inside space-y-1 mt-2 text-muted-foreground">
              <li>Keep entrance animations under 1 second for better UX</li>
              <li>Use subtle hover effects (scale, glow) for professional look</li>
              <li>Avoid too many continuous animations - can be distracting</li>
              <li>Test on mobile devices - some animations may lag</li>
              <li>Use delays to create staggered entrance effects</li>
            </ul>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
