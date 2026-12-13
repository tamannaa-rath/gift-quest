import type { Elf } from '../types'

// The workshop's own gift catalogue, used when the AI is unavailable.
// likes: interview likes this gift suits (empty = suits anyone)
// for:   relationships it suits best (empty = anyone)
// style: which elf would champion it
export type CatalogGift = {
  name: string
  price: number
  why: string
  likes: string[]
  for: string[]
  style: Elf
}

export const CATALOG: CatalogGift[] = [
  // Gardening
  { name: 'Ergonomic garden tool set', price: 1200, why: 'Comfy grips that are easy on the wrists', likes: ['Gardening'], for: ['Grandparent', 'Parent'], style: 'Practical' },
  { name: 'Self-watering herb planter', price: 1400, why: 'Fresh herbs on the windowsill all winter', likes: ['Gardening', 'Cooking', 'Tea'], for: [], style: 'Practical' },
  { name: 'Plant markers with family names', price: 600, why: 'Every plant named after someone they love', likes: ['Gardening'], for: ['Grandparent', 'Parent'], style: 'Sentimental' },
  { name: 'Pressed-flower photo frame', price: 900, why: 'Flowers and a favourite photo, kept forever', likes: ['Gardening', 'Art'], for: ['Partner', 'Grandparent'], style: 'Sentimental' },
  { name: 'Singing garden gnome', price: 650, why: 'Sings when you walk past. Loudly.', likes: ['Gardening', 'Music'], for: [], style: 'Chaotic' },
  { name: 'Giant sunflower race kit', price: 450, why: 'Whose sunflower grows tallest? War begins.', likes: ['Gardening'], for: ['Sibling', 'Friend'], style: 'Chaotic' },

  // Tea
  { name: 'Assam and Darjeeling tasting set', price: 1100, why: 'Six premium teas to compare', likes: ['Tea'], for: [], style: 'Practical' },
  { name: 'Glass infuser teapot', price: 850, why: 'Watch the leaves dance while it brews', likes: ['Tea'], for: [], style: 'Practical' },
  { name: 'Tea subscription for three months', price: 2400, why: 'A new tea arrives every month', likes: ['Tea'], for: ['Parent', 'Grandparent'], style: 'Practical' },
  { name: 'Hand-painted name mug', price: 500, why: 'Their own mug that nobody else may touch', likes: ['Tea'], for: [], style: 'Sentimental' },
  { name: 'Tea-time memory jar', price: 400, why: 'A little note to read with every cup', likes: ['Tea'], for: ['Grandparent', 'Partner', 'Parent'], style: 'Sentimental' },
  { name: 'Dinosaur tea infuser', price: 350, why: 'A tiny dinosaur takes a bath in their tea', likes: ['Tea'], for: [], style: 'Chaotic' },

  // Crosswords and books
  { name: 'Large-print crossword bundle', price: 450, why: 'Three months of puzzles, easy on the eyes', likes: ['Crosswords'], for: ['Grandparent'], style: 'Practical' },
  { name: 'Clip-on reading light', price: 600, why: 'Puzzles and stories late into the night', likes: ['Crosswords', 'Books'], for: [], style: 'Practical' },
  { name: 'Custom crossword of family memories', price: 999, why: 'Every clue is a story only they know', likes: ['Crosswords'], for: ['Grandparent', 'Parent', 'Partner'], style: 'Sentimental' },
  { name: 'Giant wall crossword poster', price: 750, why: 'A crossword so big the whole family helps', likes: ['Crosswords'], for: [], style: 'Chaotic' },
  { name: 'E-reader', price: 9000, why: 'A whole library that fits in a pocket', likes: ['Books', 'Tech'], for: [], style: 'Practical' },
  { name: 'Engraved leather bookmark', price: 350, why: 'Their name on every page they save', likes: ['Books'], for: [], style: 'Sentimental' },
  { name: 'Book and chai box', price: 1800, why: 'A hand-picked novel with chai to match', likes: ['Books', 'Tea'], for: [], style: 'Sentimental' },
  { name: 'Blind date with a book', price: 700, why: 'Wrapped in paper. No peeking. Total mystery.', likes: ['Books'], for: ['Friend', 'Sibling'], style: 'Chaotic' },
  { name: 'Book nook shelf diorama', price: 3500, why: 'A tiny glowing alley hidden between books', likes: ['Books', 'Art'], for: [], style: 'Chaotic' },

  // Gaming
  { name: 'Wireless game controller', price: 3500, why: 'No more tangled wires mid-boss-fight', likes: ['Gaming'], for: [], style: 'Practical' },
  { name: 'XL gaming mouse pad', price: 900, why: 'Room for every dramatic swipe', likes: ['Gaming', 'Tech'], for: [], style: 'Practical' },
  { name: 'Pixel-art portrait of them', price: 1200, why: 'Turned into their own game character', likes: ['Gaming', 'Art'], for: [], style: 'Sentimental' },
  { name: 'Retro handheld with 400 games', price: 1600, why: 'Old-school games for long trips', likes: ['Gaming'], for: ['Sibling', 'Friend'], style: 'Chaotic' },
  { name: 'Chaotic party card game', price: 700, why: 'Friendships tested. Laughter guaranteed.', likes: ['Gaming'], for: ['Friend', 'Sibling'], style: 'Chaotic' },

  // Cricket
  { name: 'Cricket batting gloves', price: 1300, why: 'Padded, comfy and ready for the nets', likes: ['Cricket'], for: [], style: 'Practical' },
  { name: 'Leather cricket ball set', price: 600, why: 'Real match balls for real practice', likes: ['Cricket'], for: [], style: 'Practical' },
  { name: 'Framed favourite-match ticket', price: 800, why: 'That unforgettable match, on the wall', likes: ['Cricket'], for: [], style: 'Sentimental' },
  { name: 'Mini bat signed by the family', price: 900, why: 'Every family member, one bat', likes: ['Cricket'], for: ['Parent', 'Sibling', 'Grandparent'], style: 'Sentimental' },
  { name: 'Glow-in-the-dark cricket set', price: 1100, why: 'Night cricket in the colony. Neighbours beware.', likes: ['Cricket'], for: ['Sibling', 'Friend'], style: 'Chaotic' },

  // Music
  { name: 'Bluetooth speaker', price: 2500, why: 'Their music, loud and anywhere', likes: ['Music', 'Tech'], for: [], style: 'Practical' },
  { name: 'Noise-cancelling headphones', price: 6500, why: 'Just them and the music', likes: ['Music', 'Tech'], for: [], style: 'Practical' },
  { name: 'Custom playlist record frame', price: 1100, why: 'Your songs together, framed like a vinyl', likes: ['Music'], for: ['Partner', 'Friend'], style: 'Sentimental' },
  { name: 'Pocket kalimba', price: 800, why: 'A tiny thumb piano anyone can play', likes: ['Music'], for: [], style: 'Chaotic' },
  { name: 'Karaoke mic with voice effects', price: 1300, why: 'Chipmunk voice. Robot voice. Zero shame.', likes: ['Music'], for: ['Sibling', 'Friend'], style: 'Chaotic' },

  // Cooking
  { name: 'Cast-iron skillet', price: 1500, why: 'Built to last a lifetime of dosas', likes: ['Cooking'], for: ['Parent', 'Partner'], style: 'Practical' },
  { name: 'Regional masala spice box', price: 900, why: 'Ten spices from across India', likes: ['Cooking'], for: [], style: 'Practical' },
  { name: 'Family recipe book', price: 1200, why: "Grandma's recipes, printed and bound", likes: ['Cooking'], for: ['Parent', 'Grandparent'], style: 'Sentimental' },
  { name: 'Engraved wooden spoon set', price: 700, why: 'Their name on every stir', likes: ['Cooking'], for: [], style: 'Sentimental' },
  { name: 'Weekend cooking class for two', price: 4000, why: 'A day of cooking together', likes: ['Cooking'], for: ['Partner', 'Parent'], style: 'Sentimental' },
  { name: 'Dumpling-making party kit', price: 950, why: 'Flour everywhere. Dumplings somewhere.', likes: ['Cooking'], for: [], style: 'Chaotic' },
  { name: 'Pancake art pens', price: 450, why: 'Breakfast shaped like dinosaurs', likes: ['Cooking', 'Art'], for: [], style: 'Chaotic' },

  // Art
  { name: 'Professional watercolour set', price: 1800, why: 'Artist-grade colours that really pop', likes: ['Art'], for: [], style: 'Practical' },
  { name: 'Embossed name sketchbook', price: 650, why: 'A sketchbook that is clearly theirs', likes: ['Art'], for: [], style: 'Sentimental' },
  { name: 'Paint-by-numbers of their photo', price: 1100, why: 'Paint a favourite memory by hand', likes: ['Art'], for: ['Grandparent', 'Parent', 'Partner'], style: 'Sentimental' },
  { name: 'Giant family colouring poster', price: 500, why: 'Everyone colours. Nobody stays inside the lines.', likes: ['Art'], for: [], style: 'Chaotic' },
  { name: 'Mini pottery wheel kit', price: 2800, why: 'Tiny pots, big mess, huge fun', likes: ['Art'], for: [], style: 'Chaotic' },

  // Tech
  { name: 'Fast charger and cable set', price: 1200, why: 'Never stuck at 2% again', likes: ['Tech'], for: [], style: 'Practical' },
  { name: 'Smartwatch', price: 4500, why: 'Steps, messages and alarms on the wrist', likes: ['Tech'], for: ['Parent', 'Partner'], style: 'Practical' },
  { name: 'Digital photo frame of family pictures', price: 3500, why: 'Hundreds of memories on rotation', likes: ['Tech'], for: ['Grandparent', 'Parent'], style: 'Sentimental' },
  { name: 'Tiny desk robot', price: 2200, why: 'It blinks, it beeps, it judges your work', likes: ['Tech'], for: [], style: 'Chaotic' },
  { name: 'Smart LED strip lights', price: 1300, why: 'Their room, now a disco on demand', likes: ['Tech', 'Gaming'], for: ['Sibling', 'Friend'], style: 'Chaotic' },

  // Suits anyone
  { name: 'Cosy fleece blanket', price: 1000, why: 'Warm evenings all winter', likes: [], for: [], style: 'Practical' },
  { name: 'Insulated water bottle', price: 700, why: 'Hot chai or cold water, all day', likes: [], for: [], style: 'Practical' },
  { name: 'Desk organiser with their name', price: 800, why: 'A tidy desk with a personal touch', likes: [], for: ['Teacher', 'Parent'], style: 'Practical' },
  { name: 'Handwritten letter and photo collage', price: 300, why: 'Costs little, means everything', likes: [], for: [], style: 'Sentimental' },
  { name: 'Thank-you jar of notes', price: 500, why: 'A note from everyone they have helped', likes: [], for: ['Teacher', 'Parent', 'Grandparent'], style: 'Sentimental' },
  { name: 'Open-when letters', price: 400, why: 'Letters for every mood, opened one by one', likes: [], for: ['Partner', 'Friend', 'Sibling'], style: 'Sentimental' },
  { name: 'Star map of a special night', price: 1500, why: 'The sky exactly as it was on their day', likes: [], for: ['Partner', 'Parent'], style: 'Sentimental' },
  { name: 'Personalised Christmas ornament', price: 400, why: 'Their name on the tree, every year', likes: [], for: [], style: 'Sentimental' },
  { name: 'Weekend getaway voucher', price: 8000, why: 'Two days away from everything', likes: [], for: ['Partner', 'Parent'], style: 'Sentimental' },
  { name: 'Pocket hand warmers', price: 200, why: 'Warm fingers on cold winter mornings', likes: [], for: [], style: 'Practical' },
  { name: 'Handmade card with a family photo', price: 150, why: 'Made by hand, kept for years', likes: [], for: [], style: 'Sentimental' },
  { name: 'Whoopee cushion in a Santa hat', price: 150, why: 'Festive. Loud. Deeply unserious.', likes: [], for: [], style: 'Chaotic' },
  { name: 'Box of very silly socks', price: 300, why: 'Pizza socks. Llama socks. Socks with socks on.', likes: [], for: [], style: 'Chaotic' },
  { name: 'Rubber-duck advent calendar', price: 1200, why: 'A new duck every day. Why? Why not.', likes: [], for: ['Sibling', 'Friend'], style: 'Chaotic' },
  { name: 'Mystery surprise box', price: 2000, why: 'Nobody knows what is inside. Not even us.', likes: [], for: [], style: 'Chaotic' },
]