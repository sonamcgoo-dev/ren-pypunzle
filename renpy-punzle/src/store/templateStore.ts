import { create } from 'zustand'

interface StoryTemplate {
  id: string
  name: string
  description: string
  genre: string
  theme: string
  estimated_length: 'short' | 'medium' | 'long'
  character_count: number
  difficulty: 'beginner' | 'intermediate' | 'advanced'
  structure: TemplateStructure
  prompts: TemplatePrompts
  tags: string[]
  preview_image?: string
  is_built_in: boolean
  created_at: string
}

interface TemplateStructure {
  acts: number
  chapters_per_act: number
  scenes_per_chapter: number
  branching_points: number
  endings: number
}

interface TemplatePrompts {
  story_prompt: string
  character_prompt: string
  setting_prompt: string
  dialogue_prompt: string
  conflict_prompt: string
  resolution_prompt: string
}

interface TemplateState {
  templates: StoryTemplate[]
  selectedTemplate: string | null
  customTemplates: StoryTemplate[]
  
  // Template management
  addTemplate: (template: Omit<StoryTemplate, 'id' | 'created_at'>) => void
  removeTemplate: (id: string) => void
  selectTemplate: (id: string) => void
  duplicateTemplate: (id: string) => void
  
  // Template operations
  getTemplateById: (id: string) => StoryTemplate | undefined
  getTemplatesByGenre: (genre: string) => StoryTemplate[]
  getTemplatesByDifficulty: (difficulty: string) => StoryTemplate[]
  searchTemplates: (query: string) => StoryTemplate[]
  
  // Template customization
  customizeTemplate: (id: string, customizations: Partial<StoryTemplate>) => void
  createFromTemplate: (templateId: string, customizations: Partial<StoryTemplate>) => void
}

export const useTemplateStore = create<TemplateState>((set, get) => ({
  templates: [
    {
      id: 'fantasy-epic',
      name: 'Fantasy Epic Adventure',
      description: 'A grand adventure through magical lands with heroes, villains, and ancient prophecies',
      genre: 'Fantasy',
      theme: 'Epic Adventure',
      estimated_length: 'long',
      character_count: 5,
      difficulty: 'intermediate',
      structure: {
        acts: 3,
        chapters_per_act: 5,
        scenes_per_chapter: 8,
        branching_points: 12,
        endings: 3
      },
      prompts: {
        story_prompt: 'Create an epic fantasy adventure where a young hero discovers they have magical powers and must save their kingdom from an ancient evil.',
        character_prompt: 'Generate diverse fantasy characters including a reluctant hero, a wise mentor, a mysterious ally, and a formidable villain.',
        setting_prompt: 'Design a rich fantasy world with diverse locations like magical forests, ancient castles, and mystical temples.',
        dialogue_prompt: 'Write engaging dialogue that reveals character motivations and advances the plot while maintaining fantasy tropes.',
        conflict_prompt: 'Create compelling conflicts between good and evil, internal character struggles, and political intrigue.',
        resolution_prompt: 'Craft a satisfying conclusion that resolves major plot points while leaving room for potential sequels.'
      },
      tags: ['magic', 'adventure', 'prophecy', 'epic'],
      is_built_in: true,
      created_at: new Date().toISOString()
    },
    {
      id: 'romance-school',
      name: 'School Romance',
      description: 'A heartwarming romance set in a high school setting with relatable characters and emotional depth',
      genre: 'Romance',
      theme: 'Coming of Age',
      estimated_length: 'medium',
      character_count: 4,
      difficulty: 'beginner',
      structure: {
        acts: 2,
        chapters_per_act: 4,
        scenes_per_chapter: 6,
        branching_points: 8,
        endings: 2
      },
      prompts: {
        story_prompt: 'Create a sweet romance story about high school students navigating first love, friendship, and personal growth.',
        character_prompt: 'Generate relatable teenage characters with distinct personalities, dreams, and personal challenges.',
        setting_prompt: 'Design a realistic high school setting with classrooms, clubs, and teenage social dynamics.',
        dialogue_prompt: 'Write natural teenage dialogue that captures the awkwardness and excitement of young romance.',
        conflict_prompt: 'Create conflicts that feel authentic to teenage life like misunderstandings, peer pressure, and family expectations.',
        resolution_prompt: 'Craft a heartwarming conclusion that feels earned and true to the characters\' growth.'
      },
      tags: ['romance', 'school', 'coming-of-age', 'drama'],
      is_built_in: true,
      created_at: new Date().toISOString()
    },
    {
      id: 'mystery-detective',
      name: 'Mystery Detective',
      description: 'A suspenseful mystery with clues, red herrings, and a satisfying reveal',
      genre: 'Mystery',
      theme: 'Suspense',
      estimated_length: 'medium',
      character_count: 3,
      difficulty: 'intermediate',
      structure: {
        acts: 2,
        chapters_per_act: 3,
        scenes_per_chapter: 5,
        branching_points: 6,
        endings: 2
      },
      prompts: {
        story_prompt: 'Create a compelling mystery where a detective must solve a complex crime with surprising twists.',
        character_prompt: 'Generate interesting suspects and witnesses with secrets, motives, and connections to the crime.',
        setting_prompt: 'Design atmospheric settings that enhance the mystery mood like crime scenes, interrogation rooms, and dark alleys.',
        dialogue_prompt: 'Write tense dialogue that reveals clues and character motivations through subtext and confrontation.',
        conflict_prompt: 'Create conflicts between suspects, time pressure, and obstacles that hinder the investigation.',
        resolution_prompt: 'Craft a logical but surprising reveal that ties together all clues and red herrings.'
      },
      tags: ['mystery', 'detective', 'suspense', 'crime'],
      is_built_in: true,
      created_at: new Date().toISOString()
    },
    {
      id: 'horror-survival',
      name: 'Horror Survival',
      description: 'A terrifying survival horror story with tension, scares, and desperate choices',
      genre: 'Horror',
      theme: 'Survival',
      estimated_length: 'short',
      character_count: 3,
      difficulty: 'advanced',
      structure: {
        acts: 1,
        chapters_per_act: 3,
        scenes_per_chapter: 4,
        branching_points: 10,
        endings: 4
      },
      prompts: {
        story_prompt: 'Create a terrifying survival horror story where characters must escape a deadly threat.',
        character_prompt: 'Generate characters with distinct fears, strengths, and relationships that affect their survival chances.',
        setting_prompt: 'Design claustrophobic, atmospheric settings that amplify the horror like abandoned buildings, dark forests, or isolated locations.',
        dialogue_prompt: 'Write tense dialogue that reveals panic, desperation, and the characters\' psychological state.',
        conflict_prompt: 'Create conflicts between survival instincts, moral dilemmas, and the external threat.',
        resolution_prompt: 'Craft multiple endings based on choices with some being tragic and others hopeful.'
      },
      tags: ['horror', 'survival', 'psychological', 'thriller'],
      is_built_in: true,
      created_at: new Date().toISOString()
    },
    {
      id: 'scifi-cyberpunk',
      name: 'Cyberpunk Adventure',
      description: 'A futuristic cyberpunk story with technology, rebellion, and moral ambiguity',
      genre: 'Sci-Fi',
      theme: 'Cyberpunk',
      estimated_length: 'long',
      character_count: 4,
      difficulty: 'advanced',
      structure: {
        acts: 3,
        chapters_per_act: 6,
        scenes_per_chapter: 7,
        branching_points: 15,
        endings: 4
      },
      prompts: {
        story_prompt: 'Create a cyberpunk adventure in a dystopian future where technology and humanity collide.',
        character_prompt: 'Generate characters with cybernetic enhancements, hacking skills, and complex moral compasses.',
        setting_prompt: 'Design a vibrant futuristic city with neon lights, corporate towers, and underground rebellion hideouts.',
        dialogue_prompt: 'Write dialogue that mixes technical jargon with human emotion and explores themes of transhumanism.',
        conflict_prompt: 'Create conflicts between corporations and rebels, humanity and technology, and personal loyalty and greater good.',
        resolution_prompt: 'Craft a multi-faceted conclusion that explores the consequences of technological advancement.'
      },
      tags: ['sci-fi', 'cyberpunk', 'dystopian', 'technology'],
      is_built_in: true,
      created_at: new Date().toISOString()
    }
  ],
  selectedTemplate: null,
  customTemplates: [],
  
  addTemplate: (template) => {
    const newTemplate: StoryTemplate = {
      ...template,
      id: `template_${Date.now()}`,
      created_at: new Date().toISOString()
    }
    set((state) => ({
      customTemplates: [...state.customTemplates, newTemplate]
    }))
  },
  
  removeTemplate: (id) => {
    set((state) => ({
      customTemplates: state.customTemplates.filter(t => t.id !== id)
    }))
  },
  
  selectTemplate: (id) => {
    set({ selectedTemplate: id })
  },
  
  duplicateTemplate: (id) => {
    const template = get().getTemplateById(id)
    if (template) {
      const duplicated: StoryTemplate = {
        ...template,
        id: `template_${Date.now()}`,
        name: `${template.name} (Copy)`,
        is_built_in: false,
        created_at: new Date().toISOString()
      }
      set((state) => ({
        customTemplates: [...state.customTemplates, duplicated]
      }))
    }
  },
  
  getTemplateById: (id) => {
    const allTemplates = [...get().templates, ...get().customTemplates]
    return allTemplates.find(t => t.id === id)
  },
  
  getTemplatesByGenre: (genre) => {
    const allTemplates = [...get().templates, ...get().customTemplates]
    return allTemplates.filter(t => t.genre === genre)
  },
  
  getTemplatesByDifficulty: (difficulty) => {
    const allTemplates = [...get().templates, ...get().customTemplates]
    return allTemplates.filter(t => t.difficulty === difficulty)
  },
  
  searchTemplates: (query) => {
    const allTemplates = [...get().templates, ...get().customTemplates]
    const lowerQuery = query.toLowerCase()
    return allTemplates.filter(t => 
      t.name.toLowerCase().includes(lowerQuery) ||
      t.description.toLowerCase().includes(lowerQuery) ||
      t.tags.some(tag => tag.toLowerCase().includes(lowerQuery))
    )
  },
  
  customizeTemplate: (id, customizations) => {
    set((state) => ({
      customTemplates: state.customTemplates.map(t =>
        t.id === id ? { ...t, ...customizations } : t
      )
    }))
  },
  
  createFromTemplate: (templateId, customizations) => {
    const template = get().getTemplateById(templateId)
    if (template) {
      const newTemplate: StoryTemplate = {
        ...template,
        ...customizations,
        id: `template_${Date.now()}`,
        is_built_in: false,
        created_at: new Date().toISOString()
      }
      set((state) => ({
        customTemplates: [...state.customTemplates, newTemplate],
        selectedTemplate: newTemplate.id
      }))
    }
  }
}))
