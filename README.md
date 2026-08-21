# React Birthday Web App for Isuri Ayodya ❤️

A modern, luxurious React + Vite birthday website crafted with **Framer Motion**, floating particle effects, interactive gift opening, photo memory deck, love wish cards, celebration confetti, and ambient romantic background audio.

---

## 🌟 How to Customize (Easy 1-Step Edit)

All the customizable content is centralized in one file: **`src/config.js`**.

Open `src/config.js` in any text editor or VS Code to easily change:
1. **Her Name:** Change `girlFriendName: "Isuri Ayodya"`
2. **Love Letter Text:** Change `letterText: \`...\``
3. **Photos:** Add your own photo URLs or place photos in the `public/images/` directory.
4. **Music:** Paste a direct link to any favorite song audio file.

---

## 🚀 How to Host on Vercel (Free & Instant)

Vercel is built specifically for React & Vite apps and gives you a live link (e.g. `isuri-birthday.vercel.app`) to send to her phone.

### Method 1: Using GitHub (Recommended)
1. Go to [GitHub.com](https://github.com/) and create a new repository named `isuri-birthday`.
2. Upload this folder to your GitHub repository:
   ```bash
   git init
   git add .
   git commit -m "Happy Birthday Isuri Ayodya"
   git remote add origin YOUR_GITHUB_REPO_URL
   git push -u origin main
   ```
3. Log in to [Vercel.com](https://vercel.com/) with your GitHub account.
4. Click **"Add New Project"** -> Select **`isuri-birthday`** -> Click **"Deploy"**.
5. Vercel automatically detects React/Vite and builds your site in 20 seconds!

### Method 2: Vercel CLI (Command Line)
In your terminal, run:
```bash
npx vercel
```
Follow the 3 prompts, and your site will be live instantly!

---

## 💻 Local Testing

To run the site on your computer:
```bash
npm run dev
```
Then open `http://localhost:5173` in your browser.
