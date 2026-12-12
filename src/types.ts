export type Screen = 'title' | 'quest' | 'thinking' | 'council' | 'verdict' | 'list'

export type Vibe = 'nice' | 'naughty'

export type Recipient = {
  name: string
  relationship: string
  likes: string[]
  budget: number
  vibe: Vibe
}

export type Gift = {
  name: string
  price: number
  why: string
}

export type Elf = 'Practical' | 'Sentimental' | 'Chaotic'

export type DebateLine = {
  elf: Elf
  line: string
}

export type QuestResult = {
  gifts: Gift[]
  debate: DebateLine[]
  santa: { pick: string; reason: string }
}

export type Stocking = {
  name: string
  gift: string
  price: number
  budget: number
  status: 'To buy' | 'Bought' | 'Wrapped'
}

export type SpriteKind = 'practical' | 'sentimental' | 'chaotic' | 'santa'

export type Sound = {
  sfx: boolean
  toggleSfx: () => void
}
