# Design portfolio

A React (Vite) portfolio site with swipeable carousels for each project.

## Edit your info
Open `src/content.js` and change your name, email, Instagram, project text and images. That's the only file you need to touch.

To add designs: drop `.webp`, `.png` or `.jpg` files into `public/img/`, then add them to a project in `src/content.js`. (If you use .png or .jpg, change `.webp` to your extension in `src/components/Carousel.jsx` and `src/App.jsx`, or convert images to .webp.)

## Run it on your computer
You need [Node.js](https://nodejs.org) (the LTS version) installed.

```
npm install
npm run dev
```
Then open the link it prints (usually http://localhost:5173).

## Publish on Vercel
**Option A: with GitHub (recommended, so future edits auto-update)**
1. Create a new repository on GitHub and upload this folder (or push it with git).
2. Go to vercel.com, sign in with GitHub, click **Add New → Project**, and import the repo.
3. Vercel detects Vite automatically. Click **Deploy**.

**Option B: from your terminal**
```
npm install -g vercel
vercel
```
Follow the prompts and accept the defaults.
