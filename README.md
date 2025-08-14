# E-commerce Product Customizer

A React + Vite app to customize simple products (T‑shirt, Poster, Certificate) with live preview, image upload, color & text controls, and one‑click export to PDF/PNG.

## Features
- Choose product type: T‑shirt / Poster / Certificate
- Change base color
- Add custom text (font family, size, color)
- Upload image/logo and adjust position & scale
- Live preview updates instantly
- Export high‑resolution PDF or PNG (html2pdf.js + html2canvas)
- Auto-saves to localStorage
- Responsive Bootstrap UI

## Tech
React 18, Vite, Bootstrap 5, html2pdf.js, html2canvas

## Setup
```bash
npm install
npm run dev
```
Open the printed URL (usually http://localhost:5173).

## Build
```bash
npm run build
npm run preview
```