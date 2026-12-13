# 🎄 Gift Quest: Santa's Workshop Gift Finder

> Stuck on what to gift someone? Tell the elves about them. Three elves argue it out, and Santa picks the winner.

A cozy pixel-art Christmas game that finds the right gift for anyone. You answer a short **Elf Interview** about the person. Then the **Elf Council** (the Practical, Sentimental and Chaotic Elves) debates AI-generated gift ideas, and **Santa** gives the final verdict out loud.

Built for the **[AI Sprouts Winter Hackathon](https://ai-sprouts-winter-hackathon.devpost.com/)** (Dec 12–13, 2026).

**▶ Play it:** https://gift-quest-alpha.vercel.app/ &nbsp;

![Gift Quest title screen](docs/screenshots/title.png)

---

<h2 align="center">🎄 A Peek Inside the North Pole</h2>
<p align="center">
  <i>Some snapshots from the elf recruitment experience</i>
</p>

<table>
  <tr>
    <td align="center" width="50%">
      <h3>🧝 Elf Interview</h3>
      <img src="docs/screenshots/interview.png"
           width="100%"
           alt="Elf Interview"/>
      <sub>Meet the elves and put them to the test.</sub>
    </td>
    <td align="center" width="50%">
      <h3>⚖️ Elf Council Debate</h3>
      <img src="docs/screenshots/council.png"
           width="100%"
           alt="Elf Council Debate"/>
      <sub>Where the North Pole's biggest decisions happen.</sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="50%">
      <h3>🎅 Santa's Verdict</h3>
      <img src="docs/screenshots/verdict.png"
           width="100%"
           alt="Santa's Verdict"/>
      <sub>The final judgment is in.</sub>
    </td>
    <td align="center" width="50%">
      <h3>🎁 Stockings</h3>
      <img src="docs/screenshots/stockings.png"
           width="100%"
           alt="Saved Gifts in Stockings"/>
      <sub>All your saved gifts, tucked away.</sub>
    </td>
  </tr>
</table>

---

## ✨ Features

**Core**
- **Elf Interview:** four quick questions: who the gift is for, what they like (with your own custom likes), budget pouches in ₹, and Nice or Naughty mood.
- **AI gift ideas:** Google Gemini suggests gifts that fit the person and stay within budget.
- **Elf Council debate:** three elves with their own personalities argue in speech bubbles, each with a conviction bar.
  - 🔧 **Practical Elf:** useful, good value, will actually get used.
  - 💝 **Sentimental Elf:** meaningful, personal, memorable.
  - 🎉 **Chaotic Elf:** wild, funny, unexpected.
- **Santa's verdict:** Santa picks the winning gift and explains why.

**Extras**
- 🔁 **Rematch!** The elves come up with brand-new ideas. Gifts they've already suggested aren't repeated.
- 🎅 **Hear Santa:** Santa reads his verdict aloud in a warm, jolly AI voice.
- 🧦 **Stockings:** save gifts for several people. They're stored in your browser, so no login is needed.
- 🎵 **Music and sound effects:** an original 8-bit Jingle Bells loop that goes quiet while Santa talks, plus retro sounds. Each has its own on/off switch, and your choice is remembered.
- ⌨️ **Keyboard friendly:** arrow keys, Enter and Space work throughout.
- 🛟 **Works even without AI:** if Gemini is slow, offline or out of quota, a built-in recommender takes over and still suggests gifts based on the interview answers.

---

## 🕹️ How it works

```mermaid
flowchart LR
    A["🎄 Title"] -->|New quest| B["📝 Elf Interview<br/>4 questions"]
    A -->|Stockings| F
    B --> C["⏳ Elves thinking<br/>Gemini call"]
    C -->|AI replies| D["🧝 Elf Council<br/>debate"]
    C -.->|AI unavailable| R["🛟 Offline recommender<br/>gift catalogue"]
    R -.-> D
    D --> E["🎅 Santa's verdict<br/>+ voice"]
    E -->|Put in stocking| F["🧦 Stockings"]
    E -->|Rematch!| C
    E -->|New quest| B
    F -->|Back| A
```

1. The browser sends the interview answers to `/api/elves`, a Vercel serverless function.
2. The function asks **Gemini** for gift ideas, the elves' debate and Santa's pick, returned as JSON.
3. The reply is checked and cleaned up before the game uses it:
   - prices are kept within the budget
   - every speaker must be a real elf
   - Santa's pick must be one of the suggested gifts
4. **Hear Santa** calls `/api/santa`, which uses **Gemini text-to-speech** to make Santa's voice. If that fails, the browser's built-in voice is used instead.

The API key stays on the server and is never sent to the browser.

### 🛟 Offline mode: the workshop recommender

If Gemini can't answer, the game doesn't break. This can happen with no internet, a quota limit (`429`), a broken reply or a wait of more than 30 seconds. Instead, a **content-based recommender** that runs entirely in the browser picks gifts from a built-in catalogue of 68 gifts, using the player's own interview answers.

Each gift in `src/data/catalog.ts` is tagged with the likes it suits, who it suits, its price and its style (practical, sentimental or chaotic). For every gift within budget, the recommender adds up a score:

| Signal | Points |
|---|---|
| Each matching like (custom likes also match words in gift names) | +3 |
| Suits who it's for (for example a Grandparent or a Teacher) | +2 |
| Uses 50–100% of the budget | +2 |
| Uses 25–50% of the budget | +1 |
| Style matches the mood (Nice → sentimental, Naughty → chaotic) | +1 |

Gifts over budget are never suggested. Then:
1. Each elf champions the top-scoring gift in its own style.
2. The elves debate using lines filled in with the real gifts, prices and likes.
3. Santa makes a **weighted vote**. The elf matching the mood counts 1.5×, and Santa explains his choice, for example *"Grandma loves crosswords, and at ₹999 it fits your ₹1,500 pouch."*
4. **Rematch!** still works offline. Gifts that were already shown are skipped.

A small note shows on the council screen, *"Workshop elves (offline mode)"*, so it's always clear which answer you're seeing.

---

## 🛠️ Tech stack

| Part | Tools |
|---|---|
| Front end | React 19, TypeScript, Vite |
| Styling | Tailwind CSS v4, custom pixel-art CSS, Press Start 2P and Pixelify Sans fonts |
| AI | Google Gemini (gift ideas and debate) and Gemini TTS (Santa's voice) |
| Back end | Vercel serverless functions (`api/`) |
| Storage | Browser `localStorage` |
| Audio | Web Audio API for the gapless music loop, HTML audio for sound effects |

---

## 🚀 Run it locally

You need **Node.js 20+**, the **Vercel CLI** and a free **[Gemini API key](https://aistudio.google.com/apikey)**.

```bash
git clone https://github.com/tamannaa-rath/gift-quest.git
cd gift-quest
npm install
npm i -g vercel
```

Create a file called `.env.local` in the project folder:

```env
GEMINI_API_KEY=your-key-here
# Optional:
# GEMINI_MODEL=gemini-3.8-flash
# SANTA_TTS_MODEL=gemini-3.8-flash-tts
# SANTA_VOICE=Gacrux
```

Start the app:

```bash
vercel dev
```

Then open http://localhost:3000.

> Use `vercel dev`, not `npm run dev`. Only `vercel dev` runs the AI functions in `api/`.
> On Windows, turn on **Developer Mode** first if Vercel shows `EPERM` symlink errors.

### Deploy
Import the repository on [Vercel](https://vercel.com). Add `GEMINI_API_KEY` under **Settings → Environment Variables**, then deploy.

---

## 📁 Project structure

```
api/
  elves.ts          Gemini gift ideas, debate and Santa's pick
  santa.ts          Gemini text-to-speech for Santa's voice
public/
  bg/               pixel living-room background
  sprites/          elves and Santa
  sounds/           sound effects
  music/            8-bit Jingle Bells loop
src/
  screens/          Title, Quest (Elf Interview), Loading, Council, Verdict, Stockings
  components/       Stage (scales the game to any screen), Sprite, icons, toggles
  data/             catalog.ts (offline gift catalogue), backup.ts (quick-load presets)
  lib/              askElves, recommender (offline mode), santaVoice, music, sfx, stockingsStore
  App.tsx           screen flow and game state
docs/screenshots/   images used in this README
```

---

## 🎨 Credits

- **Music:** an original 8-bit arrangement of *Jingle Bells* (James Lord Pierpont, 1857, public domain), made for this project.
- **Pixel art and sound effects:** made for this project.
- **Fonts:** [Press Start 2P](https://fonts.google.com/specimen/Press+Start+2P) and [Pixelify Sans](https://fonts.google.com/specimen/Pixelify+Sans) (SIL Open Font License).
- **AI:** [Google Gemini API](https://ai.google.dev/).

---

## 👩‍💻 Team

Made by **Tamanna Rath** ([@tamannaa-rath](https://github.com/tamannaa-rath))

## 📄 License

MIT
