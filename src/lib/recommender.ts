import type { DebateLine, Elf, Gift, QuestResult, Recipient } from '../types'
import { CATALOG, type CatalogGift } from '../data/catalog'

// Offline gift recommender: a content-based scoring system.
// Each catalogue gift gets points for matching the interview answers,
// each elf champions the best gift in its own style, and Santa picks
// the highest weighted score.

const POINTS = {
  like: 3, // per matching like
  relationship: 2, // suits who it's for
  goodBudgetUse: 2, // uses 50–100% of the budget
  okBudgetUse: 1, // uses 25–50% of the budget
  vibe: 1, // nice → sentimental, naughty → chaotic
}
// Santa listens a bit more to the elf that matches the mood
const SANTA_WEIGHT = { nice: 'Sentimental', naughty: 'Chaotic' } as const

type Scored = CatalogGift & { score: number; matched: string[] }

const rupees = (n: number) => `₹${n.toLocaleString('en-IN')}`
const pickOne = <T,>(list: T[]) => list[Math.floor(Math.random() * list.length)]

function matchedLikes(gift: CatalogGift, likes: string[]) {
  const text = `${gift.name} ${gift.likes.join(' ')}`.toLowerCase()
  // Built-in likes match by tag; custom likes ("Football") match words in the gift name too
  return likes.filter((like) => gift.likes.includes(like) || text.includes(like.toLowerCase()))
}

function scoreGift(gift: CatalogGift, r: Recipient): Scored {
  const matched = matchedLikes(gift, r.likes)
  const use = gift.price / r.budget
  let score = matched.length * POINTS.like
  if (gift.for.includes(r.relationship)) score += POINTS.relationship
  if (use >= 0.5) score += POINTS.goodBudgetUse
  else if (use >= 0.25) score += POINTS.okBudgetUse
  if (gift.style === SANTA_WEIGHT[r.vibe]) score += POINTS.vibe
  score += Math.random() * 0.5 // tiny shuffle so ties don't always go the same way
  return { ...gift, score, matched }
}

// Why this gift suits them, in words
function because(g: Scored, r: Recipient, who: string) {
  if (g.matched.length > 1) return `${who} loves ${g.matched[0].toLowerCase()} and ${g.matched[1].toLowerCase()}`
  if (g.matched.length === 1) return `${who} loves ${g.matched[0].toLowerCase()}`
  if (g.for.includes(r.relationship)) return `it's a perfect gift for a ${r.relationship.toLowerCase()}`
  return 'it suits just about anyone'
}

export function recommend(r: Recipient, avoid: string[] = []): QuestResult {
  const who = r.name.trim() || 'your giftee'
  const inBudget = CATALOG.filter((g) => g.price <= r.budget)
  // Skip gifts already shown on a Rematch, unless that leaves too few
  const fresh = inBudget.filter((g) => !avoid.includes(g.name))
  const pool = (fresh.length >= 3 ? fresh : inBudget).map((g) => scoreGift(g, r))
  pool.sort((a, b) => b.score - a.score)

  // Each elf champions the best gift in its own style
  const picks: Scored[] = []
  for (const style of ['Practical', 'Sentimental', 'Chaotic'] as Elf[]) {
    const best = pool.find((g) => g.style === style && !picks.includes(g)) ?? pool.find((g) => !picks.includes(g))
    if (best) picks.push(best)
  }
  if (picks.length < 3) throw new Error('Not enough gifts in this budget') // askElves then uses the saved debate
  const [practical, sentimental, chaotic] = picks

  // Santa's weighted vote: the elf matching the mood counts 1.5×
  const votes = picks.map((g) => ({ g, total: g.score * (g.style === SANTA_WEIGHT[r.vibe] ? 1.5 : 1) }))
  const winner = votes.sort((a, b) => b.total - a.total)[0].g

  const debate: DebateLine[] = [
    {
      elf: 'Practical',
      line: pickOne([
        `The ${lowerFirst(practical.name)}. ${sentence(practical.why)} Useful every single day!`,
        `Listen: ${lowerFirst(practical.name)}, only ${rupees(practical.price)}. ${sentence(practical.why)}`,
      ]),
    },
    {
      elf: 'Sentimental',
      line: pickOne([
        `No, the ${lowerFirst(sentimental.name)}! ${sentence(sentimental.why)} Happy tears, guaranteed.`,
        `${sentimental.name}. ${capital(because(sentimental, r, who))}, and they'll keep it forever.`,
      ]),
    },
    {
      elf: 'Chaotic',
      line: pickOne([
        `${chaotic.name.toUpperCase()}! ${sentence(chaotic.why)}`,
        `Boring, boring. ${chaotic.name}, ${rupees(chaotic.price)}. Maximum joy!`,
      ]),
    },
    { elf: 'Practical', line: `Chaotic, the ${lowerFirst(chaotic.name)} will be in a drawer by January.` },
    { elf: 'Chaotic', line: `And the ${lowerFirst(practical.name)} is a chore with a bow on it!` },
    {
      elf: 'Sentimental',
      line:
        winner === sentimental
          ? `Let's ask Santa. I think he'll choose with his heart.`
          : `Fine, let Santa decide. But whatever we pick, wrap it with love.`,
    },
  ]

  const reason =
    `Ho ho ho! The ${lowerFirst(winner.name)}: ${because(winner, r, who)}, ` +
    `and at ${rupees(winner.price)} it fits your ${rupees(r.budget)} pouch. ${winner.style} Elf wins this round!`

  const gifts: Gift[] = picks.map((g) => ({ name: g.name, price: g.price, why: g.why }))
  return { gifts, debate, santa: { pick: winner.name, reason } }
}

// "Whoopee cushion in a Santa hat" → "whoopee cushion in a Santa hat" (keeps names like Santa)
function lowerFirst(s: string) {
  return s.charAt(0).toLowerCase() + s.slice(1)
}

function sentence(s: string) {
  return /[.!?]$/.test(s) ? s : `${s}.`
}

function capital(s: string) {
  return s.charAt(0).toUpperCase() + s.slice(1)
}