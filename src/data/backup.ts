import type { QuestResult, Recipient } from '../types'

// Used now as fake AI data, and later as the backup when the AI fails
export const BACKUP_RESULT: QuestResult = {
  gifts: [
    { name: 'Self-watering herb planter', price: 1400, why: 'Fresh tea herbs on the windowsill' },
    { name: 'Ergonomic garden tool set', price: 1200, why: 'Easy on the wrists, built to last' },
    { name: 'Photo album of her garden', price: 900, why: 'Every season, printed and bound' },
    { name: 'Singing garden gnome', price: 650, why: 'Sings when you walk past. Loudly.' },
  ],
  debate: [
    { elf: 'Practical', line: 'The tool set. Her trowel is held together with tape!' },
    { elf: 'Sentimental', line: 'A photo album of her garden. Happy tears, guaranteed.' },
    { elf: 'Chaotic', line: 'A gnome that SINGS. Under budget. Maximum joy.' },
    { elf: 'Practical', line: 'She does crosswords to relax. A singing gnome is a noise complaint.' },
    { elf: 'Chaotic', line: 'Fine. But I am adding glitter to whatever we pick.' },
    { elf: 'Sentimental', line: 'Compromise: the herb planter. She grows her own tea!' },
  ],
  santa: {
    pick: 'Self-watering herb planter',
    reason: 'Ho ho ho! Grandma grows her own tea, so this keeps her herbs fresh all winter. Chaotic, the gnome can wait till next year.',
  },
}

export const PRESETS: Recipient[] = [
  { name: 'Grandma', relationship: 'Grandparent', likes: ['Gardening', 'Tea', 'Crosswords'], budget: 1500, vibe: 'nice' },
  { name: 'Arjun', relationship: 'Sibling', likes: ['Gaming', 'Cricket'], budget: 3000, vibe: 'naughty' },
  { name: 'Meera', relationship: 'Friend', likes: ['Books', 'Music', 'Art'], budget: 800, vibe: 'nice' },
]