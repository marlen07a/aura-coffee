# Aura Coffee

A responsive one-page landing site for a fictional specialty coffee shop, built with **React 18, Vite and Tailwind CSS**. The site is in Russian.

## Features

- **Sticky navigation** that changes style on scroll, with a mobile menu.
- **Hero, story, reviews and location** sections with anchor navigation.
- **Interactive menu** with tabs (espresso bar, cold coffee, pastries) and item tags.
- **Table booking form** (name, e-mail, date, message) and a **newsletter sign-up**.
  - Forms can send real e-mails through [Web3Forms](https://web3forms.com/) via `fetch`.
  - Sending is turned off by default (`SEND_EMAILS = false` in `src/AuraLandingPage.jsx`), so the demo shows the success state without sending anything.
- Fully responsive layout for mobile, tablet and desktop.

## Tech stack

React 18 · Vite · Tailwind CSS 4 · lucide-react icons · ESLint

## Run it

Requirements: Node.js 20.19 or newer.

```bash
git clone https://github.com/marlen07a/aura-coffee.git
cd aura-coffee
npm install
npm run dev       # http://localhost:5173
```

Other scripts:

```bash
npm run build     # production build in dist/
npm run preview   # serve the production build
npm run lint      # ESLint
```

To make the forms send e-mails, set `SEND_EMAILS = true` and replace the Web3Forms `access_key` with your own.

## Project structure

```
src/
├── AuraLandingPage.jsx   # the whole page: sections, menu data, forms
├── App.jsx               # renders the landing page
├── main.jsx              # React entry point
└── assets/hero.png       # hero image
```
