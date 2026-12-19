<div align="center">

# 🧠 MindVault

**Your second brain. Your ideas, organized.**

A personal knowledge dashboard for capturing study notes and sorting them into collections.

[![Next.js](https://img.shields.io/badge/Next.js-App_Router-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![Lucide](https://img.shields.io/badge/Icons-Lucide-F56565?style=for-the-badge)](https://lucide.dev)

[Live Demo](https://your-app.vercel.app) · [Report a Bug](https://github.com/YOUR-USERNAME/mindvault/issues) · [Request a Feature](https://github.com/YOUR-USERNAME/mindvault/issues)

</div>

---

## 📸 Preview

![MindVault dashboard](./public/screenshot.png)

> Add a screenshot of your dashboard at `public/screenshot.png`.

## ✨ Features

- 📊 **Quick stats:** total notes, collections and favorites at a glance
- 🗂️ **Collections:** Biology, Chemistry, Physics, Programming and Drawing, each with its own color, icon and banner art
- 🔎 **Filtered views:** open `/notes?collection=Biology` to see one collection, or `/notes` for everything
- 🕒 **Recent notes:** the latest notes on the dashboard as illustrated cards
- ⭐ **Favorites:** mark notes to pin them for quick access
- 🧩 **Reusable components:** one `NoteCard` shared by the dashboard and the notes page
- 📱 **Responsive:** one, two or three card columns depending on screen width

## 🛠️ Tech Stack

| Layer      | Technology                         |
| ---------- | ---------------------------------- |
| Framework  | Next.js (App Router)               |
| Language   | TypeScript                         |
| Styling    | Tailwind CSS with CSS variables    |
| Icons      | lucide-react                       |
| Deployment | Vercel                             |

## 📁 Project Structure

```
mindvault/
├── app/
│   ├── components/
│   │   ├── NoteCard.tsx     # Card with banner art and collection icon
│   │   └── SideBar.tsx      # Navigation and collection links
│   ├── data/
│   │   └── notes.ts         # Types, sample notes and helper functions
│   ├── notes/
│   │   └── page.tsx         # /notes and /notes?collection=...
│   ├── globals.css          # Theme variables
│   ├── layout.tsx           # Root layout with sidebar
│   └── page.tsx             # Dashboard
├── public/
└── package.json
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18.18 or later
- npm, yarn, pnpm or bun

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/CodeWithPurnendra/mindvault.git

# 2. Go into the project folder
cd mindvault

# 3. Install dependencies
npm install

# 4. Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Scripts

| Command         | What it does                      |
| --------------- | --------------------------------- |
| `npm run dev`   | Start the development server      |
| `npm run build` | Create a production build         |
| `npm run start` | Run the production build          |
| `npm run lint`  | Check the code with ESLint        |

## 🧱 How It Works

Notes live in `app/data/notes.ts`. The file exports:

- `collections`: the list of collection names
- `CollectionName` and `NoteItem`: the TypeScript types
- `notes`: the sample notes
- `getNotesByCollection()` and `getFavoriteNotes()`: helpers for filtering

Because `CollectionName` is derived from the `collections` array, adding a collection means updating the list, the card styles and the sidebar from one place.

## 🗺️ Roadmap

- [x] Dashboard with stats and recent notes
- [x] Collection filtering with URL params
- [x] Illustrated note cards
- [ ] Note detail page (`/notes/[id]`)
- [ ] Working search
- [ ] Create, edit and delete notes
- [ ] Favorites page
- [ ] Persistent storage with a database
- [ ] Dark mode

## 🤝 Contributing

Suggestions and pull requests are welcome. For larger changes, please open an issue first to discuss what you'd like to change.

1. Fork the project
2. Create your branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m "Add amazing feature"`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a pull request

## 👤 Author

**Ravi**

- GitHub: [@YOUR-USERNAME](https://github.com/YOUR-USERNAME)

---

<div align="center">

Built with Next.js, TypeScript and Tailwind CSS.

⭐ If you like this project, give it a star.

</div>
